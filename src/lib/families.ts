import { query, action } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { all } from "@prisma/orm-postgres/orm-client";
import { db, live } from "./db";
import { requireOwner, requireFamilyAccess } from "./auth";
import { calculateHours, calculateSessionCost, sumMoney, roundMoney, serializeMoneyDeep } from "./money";
import { cascadeSoftDeleteFamily } from "./soft-delete";
import { serverRedirect } from "./server-redirect";

export function formatParentNames(
  parentFirstName: string,
  parentLastName: string,
  familyMembers?: Array<{ firstName: string; lastName: string; relationship: string }>,
): string {
  const spouse = familyMembers?.find((member) => member.relationship === "PARENT");

  if (spouse && spouse.lastName === parentLastName) {
    return `${parentFirstName} & ${spouse.firstName} ${parentLastName}`;
  } else if (spouse) {
    return `${parentFirstName} ${parentLastName} & ${spouse.firstName} ${spouse.lastName}`;
  }

  return `${parentFirstName} ${parentLastName}`;
}

export const getFamilies = query(async () => {
  "use server";
  await requireOwner();
  const families = await live(db.family)
    .include("children", (children) => children.orderBy((child) => child.firstName.asc()))
    .include("familyMembers", (members) =>
      members
        .where({ relationship: "PARENT" })
        .select("firstName", "lastName", "relationship"),
    )
    .orderBy((family) => family.familyName.asc())
    .all();

  const unpaidSessions = await live(db.careSession)
    .where({ isConfirmed: true })
    .where((session) => session.status.in(["SCHEDULED", "COMPLETED"]))
    .where((session) => session.payments.none({ status: "PAID" }))
    .select("familyId", "scheduledStart", "scheduledEnd", "hourlyRate")
    .all();

  const owedByFamily = new Map<string, { total: ReturnType<typeof sumMoney>; count: number }>();

  for (const session of unpaidSessions) {
    const hours = calculateHours(
      new Date(session.scheduledStart),
      new Date(session.scheduledEnd),
    );
    const sessionCost = calculateSessionCost(hours, session.hourlyRate);
    const existing = owedByFamily.get(session.familyId) ?? {
      total: sumMoney([]),
      count: 0,
    };
    owedByFamily.set(session.familyId, {
      total: existing.total.plus(sessionCost),
      count: existing.count + 1,
    });
  }

  const familiesWithAmountOwed = families.map((family) => ({
    ...family,
    amountOwed: roundMoney(owedByFamily.get(family.id)?.total ?? 0),
    unpaidSessionCount: owedByFamily.get(family.id)?.count ?? 0,
  }));

  return serializeMoneyDeep(familiesWithAmountOwed);
}, "families");

export const getFamily = query(async (id: string) => {
  "use server";
  await requireFamilyAccess(id);
  const family = await live(db.family)
    .where({ id })
    .include("children", (children) => children.orderBy((child) => child.firstName.asc()))
    .include("familyMembers", (members) =>
      members
        .where({ relationship: "PARENT" })
        .select("firstName", "lastName", "relationship"),
    )
    .include("careSchedules", (schedules) =>
      schedules
        .include("children", (children) => children.select("id", "firstName", "lastName"))
        .include("service", (service) => service.select("id", "name", "code"))
        .include("careSessions", (sessions) => sessions.count())
        .orderBy((schedule) => schedule.startDate.desc()),
    )
    .include("careSessions", (sessions) =>
      sessions
        .include("children")
        .include("service", (service) => service.select("id", "name", "code"))
        .orderBy((session) => session.scheduledStart.desc()),
    )
    .include("payments", (payments) => payments.orderBy((payment) => payment.createdAt.desc()))
    .include("services", (services) =>
      services.include("service", (service) =>
        service.select(
          "id",
          "name",
          "code",
          "defaultHourlyRate",
          "pricingType",
          "requiresChildren",
        ),
      ),
    )
    .first();
  if (!family) throw new Error("Family not found");
  return serializeMoneyDeep(family);
}, "family");

export const createFamily = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const familyName = String(formData.get("familyName"));
    const parentFirstName = String(formData.get("parentFirstName"));
    const parentLastName = String(formData.get("parentLastName"));
    const email = String(formData.get("email"));
    const phone = String(formData.get("phone") || "");
    const address = String(formData.get("address") || "");
    const city = String(formData.get("city") || "");
    const state = String(formData.get("state") || "");
    const zipCode = String(formData.get("zipCode") || "");
    const emergencyContact = String(formData.get("emergencyContact") || "");
    const emergencyPhone = String(formData.get("emergencyPhone") || "");
    const notes = String(formData.get("notes") || "");

    const spouseFirstName = String(formData.get("spouseFirstName") || "");
    const spouseLastName = String(formData.get("spouseLastName") || "");
    const spouseEmail = String(formData.get("spouseEmail") || "");
    const spousePhone = String(formData.get("spousePhone") || "");

    const children: Array<{
      firstName: string;
      lastName: string;
      dateOfBirth: string;
      gender: string;
    }> = [];

    let childIndex = 0;
    while (true) {
      const firstName = String(formData.get(`childFirstName_${childIndex}`) || "");
      const lastName = String(formData.get(`childLastName_${childIndex}`) || "");
      const dateOfBirth = String(formData.get(`childDateOfBirth_${childIndex}`) || "");
      const gender = String(formData.get(`childGender_${childIndex}`) || "");

      if (!firstName && !lastName && !dateOfBirth) {
        break;
      }

      if (firstName && lastName && dateOfBirth) {
        children.push({ firstName, lastName, dateOfBirth, gender });
      }

      childIndex++;
    }

    const selectedServiceIds = formData.getAll("serviceIds") as string[];

    if (!familyName) {
      return new Error("Family name is required");
    }

    if (!parentFirstName || !parentLastName) {
      return new Error("Parent first and last name are required");
    }

    if (!email) {
      return new Error("Email is required");
    }

    const family = await db.family.create({
      familyName,
      parentFirstName,
      parentLastName,
      email,
      phone: phone || null,
      address: address || null,
      city: city || null,
      state: state || null,
      zipCode: zipCode || null,
      emergencyContact: emergencyContact || null,
      emergencyPhone: emergencyPhone || null,
      notes: notes || null,
      services: (services) =>
        services.create(selectedServiceIds.map((serviceId) => ({ serviceId }))),
    });

    if (spouseFirstName && spouseLastName) {
      await db.familyMember.create({
        familyId: family.id,
        firstName: spouseFirstName,
        lastName: spouseLastName,
        relationship: "PARENT",
        email: spouseEmail || null,
        phone: spousePhone || null,
        canPickup: true,
      });
    }

    for (const child of children) {
      await db.child.create({
        familyId: family.id,
        firstName: child.firstName,
        lastName: child.lastName,
        dateOfBirth: new Date(child.dateOfBirth),
        gender: (child.gender as any) || null,
      });
    }

    return serverRedirect(`/families/${family.id}`);
  } catch (err) {
    console.error("Error creating family:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create family");
  }
});

export const updateFamily = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const familyName = String(formData.get("familyName"));
    const parentFirstName = String(formData.get("parentFirstName"));
    const parentLastName = String(formData.get("parentLastName"));
    const email = String(formData.get("email"));
    const phone = String(formData.get("phone") || "");
    const address = String(formData.get("address") || "");
    const city = String(formData.get("city") || "");
    const state = String(formData.get("state") || "");
    const zipCode = String(formData.get("zipCode") || "");
    const emergencyContact = String(formData.get("emergencyContact") || "");
    const emergencyPhone = String(formData.get("emergencyPhone") || "");
    const notes = String(formData.get("notes") || "");

    const selectedServiceIds = formData.getAll("serviceIds") as string[];

    if (!familyName) {
      return new Error("Family name is required");
    }

    if (!parentFirstName || !parentLastName) {
      return new Error("Parent first and last name are required");
    }

    if (!email) {
      return new Error("Email is required");
    }

    await db.family.where({ id }).updateFirst({
      familyName,
      parentFirstName,
      parentLastName,
      email,
      phone: phone || null,
      address: address || null,
      city: city || null,
      state: state || null,
      zipCode: zipCode || null,
      emergencyContact: emergencyContact || null,
      emergencyPhone: emergencyPhone || null,
      notes: notes || null,
      services: (services) => services.where(all()).deleteAll(),
    });

    if (selectedServiceIds.length > 0) {
      await db.family.where({ id }).updateFirst({
        services: (services) =>
          services.create(selectedServiceIds.map((serviceId) => ({ serviceId }))),
      });
    }

    return serverRedirect(`/families/${id}`);
  } catch (err) {
    console.error("Error updating family:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update family");
  }
});

export const deleteFamily = action(async (id: string) => {
  "use server";
  await requireOwner();
  try {
    await cascadeSoftDeleteFamily(id);
    return reload();
  } catch (err) {
    console.error("Error deleting family:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete family");
  }
});
