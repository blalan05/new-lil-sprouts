import { action, query } from "@solidjs/router";
import { and, or } from "@prisma/orm-postgres/orm-client";
import { db, live } from "./db";
import { requireOwner, assertFamilyExists } from "./auth";
import { calculateHours, calculateSessionCost, sumMoney, addMoney, roundMoney, parseMoney, isPositiveMoney, serializeMoneyDeep } from "./money";
import { serverRedirect } from "./server-redirect";

function unpaidSessionsQuery(familyId?: string) {
  let queryBuilder = live(db.careSession)
    .where({ isConfirmed: true })
    .where((session) => session.status.in(["SCHEDULED", "IN_PROGRESS", "COMPLETED"]))
    .where((session) => session.payments.none({ status: "PAID" }));
  if (familyId) {
    queryBuilder = queryBuilder.where({ familyId });
  }
  return queryBuilder
    .include("service", (service) => service.select("id", "name", "code"))
    .include("children")
    .include("expenses", (expenses) => expenses.select("amount"))
    .include("family", (family) => family.select("id", "familyName"))
    .orderBy((session) => session.scheduledStart.asc());
}

// Get unpaid confirmed sessions for a family
export const getUnpaidSessions = query(async (familyId: string) => {
  "use server";
  await requireOwner();
  await assertFamilyExists(familyId);

  const unpaidSessions = await unpaidSessionsQuery(familyId).all();
  return serializeMoneyDeep(unpaidSessions);
}, "unpaidSessions");

// Confirmed sessions with no paid payment, optionally limited to one family.
export const getUnpaidQueue = query(async (familyId?: string) => {
  "use server";
  await requireOwner();
  if (familyId) {
    await assertFamilyExists(familyId);
  }

  const unpaidSessions = await unpaidSessionsQuery(familyId).all();
  return serializeMoneyDeep(unpaidSessions);
}, "unpaidQueue");

// Create a payment for multiple sessions
export const createPayment = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const familyId = String(formData.get("familyId"));
    const sessionIds = formData.getAll("sessionIds") as string[];
    const tips = String(formData.get("tips") || "0");
    const method = String(formData.get("method") || "");
    const notes = String(formData.get("notes") || "");
    const paidDate = String(formData.get("paidDate") || new Date().toISOString());

    if (!familyId) {
      return new Error("Family is required");
    }

    await assertFamilyExists(familyId);

    if (sessionIds.length === 0) {
      return new Error("Please select at least one session");
    }

    const sessions = await live(db.careSession)
      .where({ familyId })
      .where((session) => session.id.in(sessionIds))
      .include("children")
      .all();

    if (sessions.length === 0) {
      return new Error("No sessions found");
    }

    const sessionAmounts: ReturnType<typeof calculateSessionCost>[] = [];

    for (const session of sessions) {
      const hours = calculateHours(
        new Date(session.scheduledStart),
        new Date(session.scheduledEnd),
      );

      const sessionCost = calculateSessionCost(hours, session.hourlyRate);
      sessionAmounts.push(sessionCost);

      const expenses = await live(db.sessionExpense)
        .where({ sessionId: session.id })
        .select("amount")
        .all();
      sessionAmounts.push(sumMoney(expenses.map((exp) => exp.amount)));
    }

    const tipsAmount = parseMoney(tips);
    if (isPositiveMoney(tipsAmount)) {
      sessionAmounts.push(tipsAmount);
    }

    const totalAmount = sumMoney(sessionAmounts);

    if (!isPositiveMoney(totalAmount)) {
      return new Error("Total amount must be greater than 0");
    }

    const today = new Date();
    const dateStr = today.toISOString().split("T")[0].replace(/-/g, "");
    const randomSuffix = Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, "0");
    const baseInvoiceNumber = `INV-${dateStr}-${randomSuffix}`;

    let sessionIndex = 0;
    for (const sessionId of sessionIds) {
      const session = sessions.find((s) => s.id === sessionId);
      if (session) {
        const hours = calculateHours(
          new Date(session.scheduledStart),
          new Date(session.scheduledEnd),
        );
        const sessionAmount = calculateSessionCost(hours, session.hourlyRate);

        const expenses = await live(db.sessionExpense)
          .where({ sessionId })
          .select("amount")
          .all();
        const totalSessionAmount = addMoney(sessionAmount, sumMoney(expenses.map((exp) => exp.amount)));

        await db.payment.create({
          familyId,
          careSessionId: sessionId,
          amount: totalSessionAmount,
          status: "PAID",
          paidDate: new Date(paidDate),
          method: method || null,
          notes: notes || null,
          invoiceNumber: `${baseInvoiceNumber}-${(sessionIndex + 1).toString().padStart(2, "0")}`,
          taxYear: today.getFullYear(),
        });
        sessionIndex++;
      }
    }

    if (isPositiveMoney(tipsAmount)) {
      await db.payment.create({
        familyId,
        amount: tipsAmount,
        status: "PAID",
        paidDate: new Date(paidDate),
        method: method || null,
        notes: `Tips/Bonus${notes ? ` - ${notes}` : ""}`,
        invoiceNumber: `${baseInvoiceNumber}-TIPS`,
        taxYear: today.getFullYear(),
      });
    }

    return serverRedirect(`/payments?success=true`);
  } catch (err) {
    console.error("Error creating payment:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create payment");
  }
});

// Get all payments with optional year filter
export const getPayments = query(async (year?: number) => {
  "use server";
  await requireOwner();

  let queryBuilder = live(db.payment);
  if (year) {
    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31, 23, 59, 59);
    queryBuilder = queryBuilder.where((payment) =>
      or(
        and(payment.paidDate.gte(startOfYear), payment.paidDate.lte(endOfYear)),
        and(
          payment.paidDate.isNull(),
          payment.createdAt.gte(startOfYear),
          payment.createdAt.lte(endOfYear),
        ),
      ),
    );
  }

  const payments = await queryBuilder
    .include("family", (family) => family.select("id", "familyName"))
    .include("careSession", (session) => session.select("id", "scheduledStart", "scheduledEnd"))
    .orderBy((payment) => payment.createdAt.desc())
    .all();
  return serializeMoneyDeep(payments);
}, "payments");
