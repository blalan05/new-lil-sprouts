import { action, query } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { db, live, softDelete } from "./db";
import { requireOwner } from "./auth";
import { parseFormDate } from "./datetime";
import { serverRedirect } from "./server-redirect";

export const getUnavailabilities = query(async (userId?: string) => {
  "use server";
  await requireOwner();
  let queryBuilder = live(db.unavailability);
  if (userId) {
    queryBuilder = queryBuilder.where({ userId });
  }
  const unavailabilities = await queryBuilder.orderBy((row) => row.startDate.desc()).all();
  return unavailabilities;
}, "unavailabilities");

export const getUnavailability = query(async (id: string) => {
  "use server";
  await requireOwner();
  const unavailability = await live(db.unavailability)
    .where({ id })
    .include("user", (user) => user.select("id", "firstName", "lastName", "email"))
    .first();
  if (!unavailability) throw new Error("Unavailability not found");
  return unavailability;
}, "unavailability");

export const createUnavailability = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const userId = String(formData.get("userId") || "");
    const startDate = String(formData.get("startDate"));
    const endDate = String(formData.get("endDate"));
    const allDay = formData.get("allDay") === "true";
    const startTime = String(formData.get("startTime") || "");
    const endTime = String(formData.get("endTime") || "");
    const reason = String(formData.get("reason") || "");
    const notes = String(formData.get("notes") || "");

    if (!startDate) {
      return new Error("Start date is required");
    }

    if (!endDate) {
      return new Error("End date is required");
    }

    if (!allDay && (!startTime || !endTime)) {
      return new Error("Start and end times are required for specific time blocks");
    }

    const start = parseFormDate(startDate);
    const end = parseFormDate(endDate);

    if (end < start) {
      return new Error("End date must be after start date");
    }

    await db.unavailability.create({
      userId: userId || null,
      startDate: start,
      endDate: end,
      allDay,
      startTime: !allDay && startTime ? startTime : null,
      endTime: !allDay && endTime ? endTime : null,
      reason: reason || null,
      notes: notes || null,
    });

    return serverRedirect("/schedule");
  } catch (err) {
    console.error("Error creating unavailability:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create unavailability");
  }
});

export const updateUnavailability = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const userId = String(formData.get("userId") || "");
    const startDate = String(formData.get("startDate"));
    const endDate = String(formData.get("endDate"));
    const allDay = formData.get("allDay") === "true";
    const startTime = String(formData.get("startTime") || "");
    const endTime = String(formData.get("endTime") || "");
    const reason = String(formData.get("reason") || "");
    const notes = String(formData.get("notes") || "");

    if (!startDate) {
      return new Error("Start date is required");
    }

    if (!endDate) {
      return new Error("End date is required");
    }

    if (!allDay && (!startTime || !endTime)) {
      return new Error("Start and end times are required for specific time blocks");
    }

    const start = parseFormDate(startDate);
    const end = parseFormDate(endDate);

    if (end < start) {
      return new Error("End date must be after start date");
    }

    await db.unavailability.where({ id }).updateFirst({
      userId: userId || null,
      startDate: start,
      endDate: end,
      allDay,
      startTime: !allDay && startTime ? startTime : null,
      endTime: !allDay && endTime ? endTime : null,
      reason: reason || null,
      notes: notes || null,
    });

    return serverRedirect("/schedule");
  } catch (err) {
    console.error("Error updating unavailability:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update unavailability");
  }
});

export const deleteUnavailability = action(async (id: string) => {
  "use server";
  await requireOwner();
  try {
    await softDelete(db.unavailability, id);
    return reload();
  } catch (err) {
    console.error("Error deleting unavailability:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete unavailability");
  }
});

// Check if a date/time conflicts with unavailability
export const checkAvailability = query(
  async (date: Date, startTime?: string, endTime?: string) => {
    "use server";
    await requireOwner();
    const conflicts = await live(db.unavailability)
      .where((row) => row.startDate.lte(date))
      .where((row) => row.endDate.gte(date))
      .all();

    if (startTime && endTime && conflicts.length > 0) {
      return conflicts.filter((c) => {
        if (c.allDay) return true;

        if (c.startTime && c.endTime) {
          return !(endTime <= c.startTime || startTime >= c.endTime);
        }

        return false;
      });
    }

    return conflicts;
  },
  "check-availability"
);

// Get upcoming unavailabilities
export const getUpcomingUnavailabilities = query(async (userId?: string) => {
  "use server";
  await requireOwner();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let queryBuilder = live(db.unavailability).where((row) => row.endDate.gte(today));
  if (userId) {
    queryBuilder = queryBuilder.where({ userId });
  }

  const unavailabilities = await queryBuilder.orderBy((row) => row.startDate.asc()).all();

  return unavailabilities;
}, "upcoming-unavailabilities");
