import { query, action } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { or, and } from "@prisma/orm-postgres/orm-client";
import { db, live, softDelete } from "./db";
import { requireOwner, requireSessionFamilyAccess, assertSessionInFamily } from "./auth";
import { startOfDayUTC, endOfDayUTC } from "./datetime";
import { serverRedirect } from "./server-redirect";
import { parseMoney, serializeMoneyDeep } from "./money";

export const getCareSessionsForRange = query(async (startDate: Date, endDate: Date) => {
  "use server";
  await requireOwner();
  const sessions = await live(db.careSession)
    .where((session) => session.scheduledStart.gte(startDate))
    .where((session) => session.scheduledStart.lte(endDate))
    .include("family", (family) => family.select("id", "familyName"))
    .include("service", (service) => service.select("id", "name", "code"))
    .include("children", (children) => children.select("id", "firstName", "lastName"))
    .orderBy((session) => session.scheduledStart.asc())
    .all();

  return serializeMoneyDeep(sessions.map(session => ({
    ...session,
    scheduledStart: session.scheduledStart instanceof Date
      ? session.scheduledStart.toISOString()
      : session.scheduledStart,
    scheduledEnd: session.scheduledEnd instanceof Date
      ? session.scheduledEnd.toISOString()
      : session.scheduledEnd,
    actualStart: session.actualStart instanceof Date
      ? session.actualStart.toISOString()
      : session.actualStart || null,
    actualEnd: session.actualEnd instanceof Date
      ? session.actualEnd.toISOString()
      : session.actualEnd || null,
    dropOffTime: session.dropOffTime instanceof Date
      ? session.dropOffTime.toISOString()
      : session.dropOffTime || null,
    pickUpTime: session.pickUpTime instanceof Date
      ? session.pickUpTime.toISOString()
      : session.pickUpTime || null,
    createdAt: session.createdAt instanceof Date
      ? session.createdAt.toISOString()
      : session.createdAt,
    updatedAt: session.updatedAt instanceof Date
      ? session.updatedAt.toISOString()
      : session.updatedAt,
  })));
}, "care-sessions-range");

export const getSessionsForDay = query(async (date: Date) => {
  "use server";
  await requireOwner();
  const startOfDay = startOfDayUTC(date);
  const endOfDay = endOfDayUTC(date);

  const sessions = await live(db.careSession)
    .where((session) => session.scheduledStart.gte(startOfDay))
    .where((session) => session.scheduledStart.lte(endOfDay))
    .where((session) => session.status.neq("CANCELLED"))
    .include("family", (family) => family.select("id", "familyName"))
    .include("service", (service) => service.select("id", "name", "code"))
    .include("children", (children) => children.select("id", "firstName", "lastName"))
    .orderBy((session) => session.scheduledStart.asc())
    .all();
  return serializeMoneyDeep(sessions);
}, "sessions-for-day");

export const getUpcomingSessions = query(async (limit: number = 10) => {
  "use server";
  await requireOwner();
  const now = new Date();
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 7);

  const sessions = await live(db.careSession)
    .where((session) => session.scheduledStart.gte(now))
    .where((session) => session.scheduledStart.lte(futureDate))
    .where((session) => session.status.neq("CANCELLED"))
    .include("family", (family) => family.select("id", "familyName"))
    .include("service", (service) => service.select("id", "name", "code"))
    .include("children", (children) => children.select("id", "firstName", "lastName"))
    .orderBy((session) => session.scheduledStart.asc())
    .limit(limit)
    .all();
  return serializeMoneyDeep(sessions);
}, "upcoming-sessions");

export const getCareSession = query(async (id: string) => {
  "use server";
  await requireOwner();
  await requireSessionFamilyAccess(id);
  const session = await live(db.careSession)
    .where({ id })
    .include("family", (family) => family.select("id", "familyName", "parentFirstName", "parentLastName"))
    .include("service", (service) => service.select("id", "name", "code"))
    .include("children", (children) => children.select("id", "firstName", "lastName"))
    .include("schedule", (schedule) => schedule.select("id", "name", "recurrence"))
    .first();
  if (!session) throw new Error("Care session not found");
  return serializeMoneyDeep(session);
}, "care-session");

export const getUnavailabilitiesForRange = query(async (startDate: Date, endDate: Date) => {
  "use server";
  await requireOwner();
  const unavailabilities = await live(db.unavailability)
    .where((row) =>
      or(
        and(row.startDate.gte(startDate), row.startDate.lte(endDate)),
        and(row.endDate.gte(startDate), row.endDate.lte(endDate)),
        and(row.startDate.lte(startDate), row.endDate.gte(endDate)),
      ),
    )
    .orderBy((row) => row.startDate.asc())
    .all();
  return unavailabilities;
}, "unavailabilities-range");

export const updateCareSession = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const sessionId = String(formData.get("sessionId"));
    const breakfastCount = parseInt(String(formData.get("breakfastCount") || "0"));
    const morningSnackCount = parseInt(String(formData.get("morningSnackCount") || "0"));
    const lunchCount = parseInt(String(formData.get("lunchCount") || "0"));
    const afternoonSnackCount = parseInt(String(formData.get("afternoonSnackCount") || "0"));
    const dinnerCount = parseInt(String(formData.get("dinnerCount") || "0"));
    const notes = String(formData.get("notes") || "");

    if (!sessionId) {
      return new Error("Session ID is required");
    }

    await requireSessionFamilyAccess(sessionId);

    const updatedSession = await db.careSession
      .where({ id: sessionId })
      .select("familyId")
      .updateFirst({
        breakfastCount,
        morningSnackCount,
        lunchCount,
        afternoonSnackCount,
        dinnerCount,
        notes: notes || null,
      });

    return serverRedirect(`/families/${updatedSession?.familyId}/sessions/${sessionId}`);
  } catch (err) {
    console.error("Error updating care session:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update care session");
  }
});

export const editCareSessionFull = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const sessionId = String(formData.get("sessionId"));
    const scheduledStart = String(formData.get("scheduledStart"));
    const scheduledEnd = String(formData.get("scheduledEnd"));
    const hourlyRate = formData.get("hourlyRate")
      ? parseMoney(String(formData.get("hourlyRate")))
      : null;
    const notes = String(formData.get("notes") || "");
    const isConfirmed = formData.get("isConfirmed") === "true";
    const status = String(formData.get("status"));

    const childIds: string[] = [];
    formData.forEach((value, key) => {
      if (key.startsWith("child_")) {
        childIds.push(String(value));
      }
    });

    if (!sessionId || !scheduledStart || !scheduledEnd) {
      return new Error("Session ID, start time, and end time are required");
    }

    await requireSessionFamilyAccess(sessionId);

    const { datetimeLocalToUTC } = await import("./datetime");

    const timezoneOffsetMinutes = formData.get("timezoneOffset")
      ? parseInt(String(formData.get("timezoneOffset")))
      : undefined;
    const timezoneOffsetHours = timezoneOffsetMinutes !== undefined ? timezoneOffsetMinutes / 60 : undefined;

    const current = await live(db.careSession).where({ id: sessionId }).include("children").first();
    const updatedSession = await db.careSession.where({ id: sessionId }).updateFirst({
      scheduledStart: datetimeLocalToUTC(scheduledStart, timezoneOffsetHours),
      scheduledEnd: datetimeLocalToUTC(scheduledEnd, timezoneOffsetHours),
      hourlyRate,
      notes: notes || null,
      isConfirmed,
      status: status as any,
    });

    if (current?.children?.length) {
      await db.careSession.where({ id: sessionId }).updateFirst({
        children: (children) => children.disconnect(current.children.map((child) => ({ id: child.id }))),
      });
    }
    if (childIds.length) {
      await db.careSession.where({ id: sessionId }).updateFirst({
        children: (children) => children.connect(childIds.map((id) => ({ id }))),
      });
    }

    const familyId = updatedSession?.familyId ?? current?.familyId;
    return serverRedirect(`/families/${familyId}/sessions/${sessionId}`);
  } catch (err) {
    console.error("Error editing care session:", err);
    return new Error(err instanceof Error ? err.message : "Failed to edit care session");
  }
});

export const deleteCareSession = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));

    if (!id) {
      return new Error("Session ID is required");
    }

    await requireSessionFamilyAccess(id);

    await softDelete(db.careSession, id);

    return reload();
  } catch (err) {
    console.error("Error deleting care session:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete care session");
  }
});
