import { action, query } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { db, live } from "./db";
import { requireParent, getCurrentFamilyId } from "./auth";
import { calculateHours, serializeMoneyDeep } from "./money";
import { sendDailySummary } from "./notification-helpers";

export const getMyFamily = query(async () => {
  "use server";
  const user = await requireParent();
  const family = await live(db.family)
    .where({ id: user.familyId })
    .include("children", (children) => children.orderBy((child) => child.firstName.asc()))
    .first();
  if (!family) throw new Error("Family not found");
  return family;
}, "portal-family");

export const getMyUpcomingSessions = query(async () => {
  "use server";
  const user = await requireParent();
  const now = new Date();
  const sessions = await live(db.careSession)
    .where({ familyId: user.familyId })
    .where((session) => session.scheduledStart.gte(now))
    .where((session) => session.status.neq("CANCELLED"))
    .include("service", (service) => service.select("name"))
    .include("children", (children) => children.select("id", "firstName", "lastName"))
    .orderBy((session) => session.scheduledStart.asc())
    .limit(10)
    .all();
  return serializeMoneyDeep(sessions);
}, "portal-upcoming-sessions");

export const getMyChildren = query(async () => {
  "use server";
  const user = await requireParent();
  return live(db.child)
    .where({ familyId: user.familyId })
    .orderBy((child) => child.firstName.asc())
    .all();
}, "portal-children");

export const getMyChildReports = query(async (limit = 20) => {
  "use server";
  const user = await requireParent();
  const childIds = (
    await live(db.child).where({ familyId: user.familyId }).select("id").all()
  ).map((child) => child.id);

  if (childIds.length === 0) return [];

  return live(db.sessionReport)
    .where((report) => report.childId.in(childIds))
    .include("child", (child) => child.select("id", "firstName", "lastName"))
    .include("careSession", (session) =>
      session.select(
        "id",
        "scheduledStart",
        "breakfastCount",
        "morningSnackCount",
        "lunchCount",
        "afternoonSnackCount",
        "dinnerCount",
      ),
    )
    .orderBy((report) => report.timestamp.desc())
    .limit(limit)
    .all();
}, "portal-child-reports");

export const getMyDailyDigest = query(async (date?: Date) => {
  "use server";
  const user = await requireParent();
  const day = date ?? new Date();
  const start = new Date(day);
  start.setHours(0, 0, 0, 0);
  const end = new Date(day);
  end.setHours(23, 59, 59, 999);

  await sendDailySummary(user.familyId, start);

  const sessions = await live(db.careSession)
    .where({ familyId: user.familyId })
    .where((session) => session.scheduledStart.gte(start))
    .where((session) => session.scheduledStart.lte(end))
    .where((session) => session.status.neq("CANCELLED"))
    .include("children", (children) => children.select("firstName", "lastName"))
    .include("reports", (reports) =>
      reports.include("child", (child) => child.select("firstName", "lastName")),
    )
    .orderBy((session) => session.scheduledStart.asc())
    .all();

  return sessions.map((session) => ({
    id: session.id,
    scheduledStart: session.scheduledStart,
    scheduledEnd: session.scheduledEnd,
    hours: calculateHours(session.scheduledStart, session.scheduledEnd),
    children: session.children,
    mealCounts: {
      breakfast: session.breakfastCount,
      morningSnack: session.morningSnackCount,
      lunch: session.lunchCount,
      afternoonSnack: session.afternoonSnackCount,
      dinner: session.dinnerCount,
    },
    reports: session.reports,
  }));
}, "portal-daily-digest");

export const confirmMySession = action(async (sessionId: string) => {
  "use server";
  const user = await requireParent();
  const session = await live(db.careSession)
    .where({ id: sessionId, familyId: user.familyId })
    .first();
  if (!session) {
    return new Error("Session not found");
  }
  await db.careSession.where({ id: sessionId }).updateFirst({ isConfirmed: true });
  return reload();
});

export const getPortalContext = query(async () => {
  "use server";
  const familyId = await getCurrentFamilyId();
  return { familyId };
}, "portal-context");
