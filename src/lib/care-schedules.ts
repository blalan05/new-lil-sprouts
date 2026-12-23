import { action, query } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { db, live, softDelete, type DayOfWeek, type RecurrencePattern } from "./db";
import { requireOwner, assertFamilyExists, requireCareScheduleAccess, assertScheduleInFamily, requireSessionFamilyAccess } from "./auth";
import { datetimeLocalToUTC, parseFormDate } from "./datetime";
import { calculateServiceRate } from "./services";
import { parseMoney } from "./money";
import { serverRedirect } from "./server-redirect";

export const getCareSchedules = query(async (familyId: string) => {
  "use server";
  await requireOwner();
  await assertFamilyExists(familyId);
  const schedules = await live(db.careSchedule)
    .where({ familyId })
    .include("children", (children) => children.select("id", "firstName", "lastName"))
    .include("service", (service) => service.select("id", "name", "code"))
    .include("careSessions", (sessions) => sessions.count())
    .orderBy((schedule) => schedule.startDate.desc())
    .all();
  return schedules;
}, "care-schedules");

export const getCareSchedule = query(async (id: string) => {
  "use server";
  await requireOwner();
  await requireCareScheduleAccess(id);
  const schedule = await live(db.careSchedule)
    .where({ id })
    .include("family")
    .include("children")
    .include("careSessions", (sessions) =>
      sessions.orderBy((session) => session.scheduledStart.desc()).limit(20),
    )
    .first();
  if (!schedule) throw new Error("Care schedule not found");
  return schedule;
}, "care-schedule");

export const createCareSchedule = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const familyId = String(formData.get("familyId"));
    const name = String(formData.get("name"));
    const serviceId = String(formData.get("serviceId"));
    const recurrence = String(formData.get("recurrence")) as RecurrencePattern;
    const startTime = String(formData.get("startTime"));
    const endTime = String(formData.get("endTime"));
    const hourlyRate = String(formData.get("hourlyRate") || "");
    const startDate = String(formData.get("startDate"));
    const endDate = String(formData.get("endDate") || "");
    const notes = String(formData.get("notes") || "");

    const daysOfWeek: DayOfWeek[] = [];
    const allDays: DayOfWeek[] = [
      "SUNDAY",
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY",
      "SATURDAY",
    ];
    for (const day of allDays) {
      if (formData.get(`day_${day}`) === "true") {
        daysOfWeek.push(day);
      }
    }

    const childIds: string[] = [];
    const childIdData = formData.getAll("childIds");
    for (const id of childIdData) {
      if (id) childIds.push(String(id));
    }

    const scheduleName =
      name ||
      (recurrence === "ONCE" ? `Session on ${new Date(startDate).toLocaleDateString()}` : "");

    if (!scheduleName && recurrence !== "ONCE") {
      return new Error("Schedule name is required");
    }

    await assertFamilyExists(familyId);

    if (!startTime || !endTime) {
      return new Error("Start and end times are required");
    }

    if (!startDate) {
      return new Error("Start date is required");
    }

    if (recurrence !== "ONCE" && daysOfWeek.length === 0) {
      return new Error("Please select at least one day of the week");
    }

    if (!serviceId || serviceId === "") {
      return new Error("Please select a service");
    }

    const service = await live(db.service).where({ id: serviceId }).first();

    if (!service) {
      return new Error("Service not found");
    }

    if (service.requiresChildren && childIds.length === 0) {
      return new Error(`Please select at least one child for ${service.name}`);
    }

    let finalHourlyRate: Awaited<ReturnType<typeof calculateServiceRate>> = null;
    if (hourlyRate) {
      finalHourlyRate = parseMoney(hourlyRate);
    } else {
      finalHourlyRate = await calculateServiceRate(serviceId, childIds.length);
    }

    const finalDaysOfWeek = recurrence === "ONCE" ? [] : daysOfWeek;

    const schedule = await db.careSchedule.create({
      familyId,
      name: scheduleName,
      serviceId,
      recurrence,
      daysOfWeek: finalDaysOfWeek,
      startTime,
      endTime,
      hourlyRate: finalHourlyRate,
      startDate: parseFormDate(startDate),
      endDate: endDate ? parseFormDate(endDate) : null,
      notes: notes || null,
      children: (children) => children.connect(childIds.map((id) => ({ id }))),
    });

    const timezoneOffsetMinutes = formData.get("timezoneOffset")
      ? parseInt(String(formData.get("timezoneOffset")))
      : undefined;
    const timezoneOffsetHours = timezoneOffsetMinutes !== undefined ? timezoneOffsetMinutes / 60 : undefined;

    if (recurrence === "ONCE") {
      const sessionStart = datetimeLocalToUTC(`${startDate}T${startTime}`, timezoneOffsetHours);
      const sessionEnd = datetimeLocalToUTC(`${startDate}T${endTime}`, timezoneOffsetHours);

      await db.careSession.create({
        familyId,
        scheduleId: schedule.id,
        serviceId,
        scheduledStart: sessionStart,
        scheduledEnd: sessionEnd,
        hourlyRate: finalHourlyRate,
        status: "SCHEDULED",
        isConfirmed: true,
        notes: notes || null,
        children: (children) => children.connect(childIds.map((id) => ({ id }))),
      });

      return serverRedirect(`/families/${familyId}`);
    }

    return serverRedirect(`/families/${familyId}/schedules/${schedule.id}`);
  } catch (err) {
    console.error("Error creating care schedule:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create care schedule");
  }
});

export const updateCareSchedule = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const familyId = String(formData.get("familyId"));
    const name = String(formData.get("name"));
    const serviceId = String(formData.get("serviceId"));
    const recurrence = String(formData.get("recurrence")) as RecurrencePattern;
    const startTime = String(formData.get("startTime"));
    const endTime = String(formData.get("endTime"));
    const hourlyRate = String(formData.get("hourlyRate") || "");
    const startDate = String(formData.get("startDate"));
    const endDate = String(formData.get("endDate") || "");
    const notes = String(formData.get("notes") || "");
    const isActive = formData.get("isActive") === "true";

    const daysOfWeek: DayOfWeek[] = [];
    const allDays: DayOfWeek[] = [
      "SUNDAY",
      "MONDAY",
      "TUESDAY",
      "WEDNESDAY",
      "THURSDAY",
      "FRIDAY",
      "SATURDAY",
    ];
    for (const day of allDays) {
      if (formData.get(`day_${day}`) === "true") {
        daysOfWeek.push(day);
      }
    }

    const childIds: string[] = [];
    const childIdData = formData.getAll("childIds");
    for (const childId of childIdData) {
      if (childId) childIds.push(String(childId));
    }

    if (!name) {
      return new Error("Schedule name is required");
    }

    await assertScheduleInFamily(id, familyId);

    if (!startTime || !endTime) {
      return new Error("Start and end times are required");
    }

    if (!startDate) {
      return new Error("Start date is required");
    }

    if (recurrence === "WEEKLY" && daysOfWeek.length === 0) {
      return new Error("Please select at least one day of the week");
    }

    const service = await live(db.service).where({ id: serviceId }).first();

    if (!service) {
      return new Error("Service not found");
    }

    if (service.requiresChildren && childIds.length === 0) {
      return new Error(`Please select at least one child for ${service.name}`);
    }

    const current = await live(db.careSchedule).where({ id }).include("children").first();

    await db.careSchedule.where({ id }).updateFirst({
      name,
      serviceId,
      recurrence,
      daysOfWeek,
      startTime,
      endTime,
      hourlyRate: hourlyRate ? parseMoney(hourlyRate) : null,
      startDate: parseFormDate(startDate),
      endDate: endDate ? parseFormDate(endDate) : null,
      notes: notes || null,
      isActive,
    });

    if (current?.children?.length) {
      await db.careSchedule.where({ id }).updateFirst({
        children: (children) => children.disconnect(current.children.map((child) => ({ id: child.id }))),
      });
    }
    if (childIds.length) {
      await db.careSchedule.where({ id }).updateFirst({
        children: (children) => children.connect(childIds.map((childId) => ({ id: childId }))),
      });
    }

    return serverRedirect(`/families/${familyId}/schedules/${id}`);
  } catch (err) {
    console.error("Error updating care schedule:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update care schedule");
  }
});

export const deleteCareSchedule = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));

    if (!id) {
      return new Error("Schedule ID is required");
    }

    await requireCareScheduleAccess(id);

    await softDelete(db.careSchedule, id);
    return reload();
  } catch (err) {
    console.error("Error deleting care schedule:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete care schedule");
  }
});

export const generateSessionsFromSchedule = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const scheduleId = String(formData.get("scheduleId"));
    const startDate = parseFormDate(String(formData.get("startDate")));
    const endDate = parseFormDate(String(formData.get("endDate")));

    await requireCareScheduleAccess(scheduleId);

    const schedule = await live(db.careSchedule)
      .where({ id: scheduleId })
      .include("children")
      .include("service")
      .first();

    if (!schedule) {
      return new Error("Schedule not found");
    }

    if (!schedule.isActive) {
      return new Error("Cannot generate sessions from inactive schedule");
    }

    const sessions: Array<{
      familyId: string;
      scheduleId: string;
      serviceId: string;
      scheduledStart: Date;
      scheduledEnd: Date;
      hourlyRate: typeof schedule.hourlyRate;
      status: "SCHEDULED";
      isConfirmed: boolean;
      childIds: string[];
    }> = [];
    const currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      const dayOfWeek = [
        "SUNDAY",
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
      ][currentDate.getDay()] as DayOfWeek;

      if ((schedule.daysOfWeek ?? []).includes(dayOfWeek)) {
        const year = currentDate.getFullYear();
        const month = String(currentDate.getMonth() + 1).padStart(2, "0");
        const day = String(currentDate.getDate()).padStart(2, "0");
        const dateString = `${year}-${month}-${day}`;

        const timezoneOffsetMinutes = formData.get("timezoneOffset")
          ? parseInt(String(formData.get("timezoneOffset")))
          : undefined;
        const timezoneOffsetHours = timezoneOffsetMinutes !== undefined ? timezoneOffsetMinutes / 60 : undefined;

        const scheduledStart = datetimeLocalToUTC(`${dateString}T${schedule.startTime}`, timezoneOffsetHours);
        const scheduledEnd = datetimeLocalToUTC(`${dateString}T${schedule.endTime}`, timezoneOffsetHours);

        const existingSession = await live(db.careSession)
          .where({ scheduleId, scheduledStart })
          .first();

        if (!existingSession) {
          let sessionHourlyRate = schedule.hourlyRate;
          if (!sessionHourlyRate && schedule.service) {
            sessionHourlyRate = await calculateServiceRate(
              schedule.service.id,
              schedule.children.length,
            );
          }

          sessions.push({
            familyId: schedule.familyId,
            scheduleId: schedule.id,
            serviceId: schedule.serviceId,
            scheduledStart,
            scheduledEnd,
            hourlyRate: sessionHourlyRate,
            status: "SCHEDULED",
            isConfirmed: false,
            childIds: schedule.children.map((child) => child.id),
          });
        }
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    for (const sessionData of sessions) {
      await db.careSession.create({
        familyId: sessionData.familyId,
        scheduleId: sessionData.scheduleId,
        serviceId: sessionData.serviceId,
        scheduledStart: sessionData.scheduledStart,
        scheduledEnd: sessionData.scheduledEnd,
        hourlyRate: sessionData.hourlyRate,
        status: sessionData.status,
        isConfirmed: sessionData.isConfirmed,
        children: (children) => children.connect(sessionData.childIds.map((id) => ({ id }))),
      });
    }

    return {
      success: true,
      count: sessions.length,
      message: `Generated ${sessions.length} care session(s)`,
    };
  } catch (err) {
    console.error("Error generating sessions:", err);
    return new Error(err instanceof Error ? err.message : "Failed to generate sessions");
  }
});

export const recordDropOff = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const sessionId = String(formData.get("sessionId"));
    const dropOffBy = String(formData.get("dropOffBy"));
    const dropOffById = String(formData.get("dropOffById") || "");
    const dropOffTime = String(formData.get("dropOffTime") || "");

    if (!sessionId) {
      return new Error("Session ID is required");
    }

    if (!dropOffBy) {
      return new Error("Drop-off person is required");
    }

    await requireSessionFamilyAccess(sessionId);

    await db.careSession.where({ id: sessionId }).updateFirst({
      dropOffBy,
      dropOffById: dropOffById || null,
      dropOffTime: dropOffTime ? datetimeLocalToUTC(dropOffTime) : new Date(),
      status: "IN_PROGRESS",
      isConfirmed: true,
    });

    return reload();
  } catch (err) {
    console.error("Error recording drop-off:", err);
    return new Error(err instanceof Error ? err.message : "Failed to record drop-off");
  }
});

export const recordPickUp = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const sessionId = String(formData.get("sessionId"));
    const pickUpBy = String(formData.get("pickUpBy"));
    const pickUpById = String(formData.get("pickUpById") || "");
    const pickUpTime = String(formData.get("pickUpTime") || "");

    if (!sessionId) {
      return new Error("Session ID is required");
    }

    if (!pickUpBy) {
      return new Error("Pick-up person is required");
    }

    await requireSessionFamilyAccess(sessionId);

    await db.careSession.where({ id: sessionId }).updateFirst({
      pickUpBy,
      pickUpById: pickUpById || null,
      pickUpTime: pickUpTime ? datetimeLocalToUTC(pickUpTime) : new Date(),
      status: "COMPLETED",
      isConfirmed: true,
    });

    return reload();
  } catch (err) {
    console.error("Error recording pick-up:", err);
    return new Error(err instanceof Error ? err.message : "Failed to record pick-up");
  }
});
