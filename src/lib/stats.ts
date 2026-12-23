import { query } from "@solidjs/router";
import { db, live, countRows } from "./db";
import { requireOwner } from "./auth";
import {
  calculateHours as calcHours,
  calculateSessionCost,
  sumMoney,
  addMoney,
  roundMoney,
  isPositiveMoney,
  toDecimal,
  serializeMoneyDeep,
} from "./money";

export const getStatsForPeriod = query(
  async (period: "lastWeek" | "thisWeek" | "month" | "ytd") => {
    "use server";
    await requireOwner();
    const now = new Date();
    let startDate: Date;
    let endDate: Date = new Date(now);
    endDate.setHours(23, 59, 59, 999);

    switch (period) {
      case "lastWeek": {
        const lastWeekStart = new Date(now);
        lastWeekStart.setDate(now.getDate() - now.getDay() - 6);
        lastWeekStart.setHours(0, 0, 0, 0);
        startDate = lastWeekStart;
        const lastWeekEnd = new Date(lastWeekStart);
        lastWeekEnd.setDate(lastWeekStart.getDate() + 6);
        endDate = lastWeekEnd;
        endDate.setHours(23, 59, 59, 999);
        break;
      }
      case "thisWeek": {
        const thisWeekStart = new Date(now);
        thisWeekStart.setDate(now.getDate() - now.getDay() + 1);
        thisWeekStart.setHours(0, 0, 0, 0);
        startDate = thisWeekStart;
        const thisWeekEnd = new Date(thisWeekStart);
        thisWeekEnd.setDate(thisWeekStart.getDate() + 6);
        endDate = thisWeekEnd;
        endDate.setHours(23, 59, 59, 999);
        break;
      }
      case "month": {
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        startDate.setHours(0, 0, 0, 0);
        endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
        break;
      }
      case "ytd": {
        startDate = new Date(now.getFullYear(), 0, 1);
        startDate.setHours(0, 0, 0, 0);
        break;
      }
    }

    const sessions = await live(db.careSession)
      .where((session) => session.scheduledStart.gte(startDate))
      .where((session) => session.scheduledStart.lte(endDate))
      .where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"]))
      .include("expenses", (expenses) => expenses.select("amount"))
      .all();

    const hours = sessions.reduce((total, session) => {
      const sessionHours = calcHours(
        new Date(session.scheduledStart),
        new Date(session.scheduledEnd),
      );
      return total + sessionHours;
    }, 0);

    const moneyAmounts: ReturnType<typeof calculateSessionCost>[] = [];
    for (const session of sessions) {
      const sessionHours = calcHours(
        new Date(session.scheduledStart),
        new Date(session.scheduledEnd),
      );
      const rate = session.hourlyRate || 0;
      const sessionAmount = calculateSessionCost(sessionHours, rate);
      moneyAmounts.push(sessionAmount);

      const expenses = session.expenses || [];
      const expenseTotal = sumMoney(expenses.map((exp) => exp.amount));
      if (isPositiveMoney(expenseTotal)) {
        moneyAmounts.push(expenseTotal);
      }
    }
    const money = roundMoney(sumMoney(moneyAmounts));

    return {
      hours,
      money,
      period,
    };
  },
  "stats-for-period",
);

export const getWeeklyStats = query(async () => {
  "use server";
  await requireOwner();
  const now = new Date();

  const thisWeekStart = new Date(now);
  thisWeekStart.setDate(now.getDate() - now.getDay() + 1);
  thisWeekStart.setHours(0, 0, 0, 0);

  const thisWeekEnd = new Date(thisWeekStart);
  thisWeekEnd.setDate(thisWeekStart.getDate() + 6);
  thisWeekEnd.setHours(23, 59, 59, 999);

  const lastWeekStart = new Date(thisWeekStart);
  lastWeekStart.setDate(thisWeekStart.getDate() - 7);

  const lastWeekEnd = new Date(thisWeekEnd);
  lastWeekEnd.setDate(thisWeekEnd.getDate() - 7);

  const thisWeekSessions = await live(db.careSession)
    .where((session) => session.scheduledStart.gte(thisWeekStart))
    .where((session) => session.scheduledStart.lte(thisWeekEnd))
    .where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"]))
    .include("expenses", (expenses) => expenses.select("amount"))
    .all();

  const lastWeekSessions = await live(db.careSession)
    .where((session) => session.scheduledStart.gte(lastWeekStart))
    .where((session) => session.scheduledStart.lte(lastWeekEnd))
    .where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"]))
    .include("expenses", (expenses) => expenses.select("amount"))
    .all();

  const calculateHours = (sessions: any[]) => {
    return sessions.reduce((total, session) => {
      const hours = calcHours(new Date(session.scheduledStart), new Date(session.scheduledEnd));
      return total + hours;
    }, 0);
  };

  const calculateMoney = (sessions: any[]) => {
    const moneyAmounts: ReturnType<typeof calculateSessionCost>[] = [];
    for (const session of sessions) {
      const hours = calcHours(new Date(session.scheduledStart), new Date(session.scheduledEnd));
      const rate = session.hourlyRate || 0;
      const sessionAmount = calculateSessionCost(hours, rate);
      moneyAmounts.push(sessionAmount);

      const expenses = session.expenses || [];
      const expenseTotal = sumMoney(expenses.map((exp: { amount: unknown }) => exp.amount));
      if (isPositiveMoney(expenseTotal)) {
        moneyAmounts.push(expenseTotal);
      }
    }
    return roundMoney(sumMoney(moneyAmounts));
  };

  const thisWeekHours = calculateHours(thisWeekSessions);
  const lastWeekHours = calculateHours(lastWeekSessions);
  const thisWeekMoney = calculateMoney(thisWeekSessions);
  const lastWeekMoney = calculateMoney(lastWeekSessions);

  return {
    thisWeek: {
      hours: thisWeekHours,
      money: thisWeekMoney,
    },
    lastWeek: {
      hours: lastWeekHours,
      money: lastWeekMoney,
    },
  };
}, "weekly-stats");

export const getDashboardStats = query(async () => {
  "use server";
  await requireOwner();
  const now = new Date();

  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const thisMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

  const activeFamiliesCount = await countRows(
    live(db.family).where((family) =>
      family.careSessions.some((session) => session.scheduledStart.gte(thisMonthStart)),
    ),
  );

  const upcomingDate = new Date();
  upcomingDate.setDate(upcomingDate.getDate() + 7);
  const upcomingSessionsCount = await countRows(
    live(db.careSession)
      .where((session) => session.scheduledStart.gte(now))
      .where((session) => session.scheduledStart.lte(upcomingDate))
      .where((session) => session.status.neq("CANCELLED")),
  );

  const unpaidSessionsCount = await countRows(
    live(db.careSession)
      .where({ isConfirmed: true })
      .where((session) => session.status.in(["SCHEDULED", "IN_PROGRESS", "COMPLETED"]))
      .where((session) => session.payments.none({ status: "PAID" })),
  );

  const thisMonthSessions = await live(db.careSession)
    .where((session) => session.scheduledStart.gte(thisMonthStart))
    .where((session) => session.scheduledStart.lte(thisMonthEnd))
    .where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"]))
    .all();

  const thisMonthHours = thisMonthSessions.reduce((total, session) => {
    const hours = calcHours(new Date(session.scheduledStart), new Date(session.scheduledEnd));
    return total + hours;
  }, 0);

  const thisMonthSessionsWithExpenses = await live(db.careSession)
    .where((session) => session.scheduledStart.gte(thisMonthStart))
    .where((session) => session.scheduledStart.lte(thisMonthEnd))
    .where((session) => session.status.in(["COMPLETED", "IN_PROGRESS"]))
    .include("expenses", (expenses) => expenses.select("amount"))
    .all();

  const thisMonthMoneyAmounts: ReturnType<typeof calculateSessionCost>[] = [];
  for (const session of thisMonthSessionsWithExpenses) {
    const hours = calcHours(new Date(session.scheduledStart), new Date(session.scheduledEnd));
    const rate = session.hourlyRate || 0;
    const sessionAmount = calculateSessionCost(hours, rate);
    thisMonthMoneyAmounts.push(sessionAmount);

    const expenses = session.expenses || [];
    const expenseTotal = sumMoney(expenses.map((exp) => exp.amount));
    if (isPositiveMoney(expenseTotal)) {
      thisMonthMoneyAmounts.push(expenseTotal);
    }
  }
  const thisMonthMoney = roundMoney(sumMoney(thisMonthMoneyAmounts));

  const sessionsWithRates = thisMonthSessions.filter((s) => isPositiveMoney(s.hourlyRate));
  const averageHourlyRate =
    sessionsWithRates.length > 0
      ? toDecimal(
          sumMoney(sessionsWithRates.map((s) => s.hourlyRate)).dividedBy(sessionsWithRates.length),
        ).toNumber()
      : 0;

  return {
    activeFamilies: activeFamiliesCount,
    upcomingSessions: upcomingSessionsCount,
    unpaidSessions: unpaidSessionsCount,
    thisMonthHours,
    thisMonthMoney,
    averageHourlyRate,
  };
}, "dashboard-stats");
