import { action, query } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { db, live, softDelete, type ReportSeverity, type ReportType } from "./db";
import { requireOwner, requireSessionFamilyAccess, requireChildAccess, assertFamilyExists } from "./auth";
import { notifyIncidentReport } from "./notification-helpers";
import { serverRedirect } from "./server-redirect";

export const getSessionReports = query(async (careSessionId: string) => {
  "use server";
  await requireOwner();
  await requireSessionFamilyAccess(careSessionId);
  const reports = await live(db.sessionReport)
    .where({ careSessionId })
    .include("child", (child) => child.select("id", "firstName", "lastName"))
    .include("reportedBy", (user) => user.select("id", "firstName", "lastName"))
    .orderBy((report) => report.timestamp.desc())
    .all();
  return reports;
}, "session-reports");

export const getChildReports = query(async (childId: string, limit?: number) => {
  "use server";
  await requireOwner();
  await requireChildAccess(childId);
  let queryBuilder = live(db.sessionReport)
    .where({ childId })
    .include("careSession", (session) => session.select("id", "scheduledStart", "scheduledEnd"))
    .include("reportedBy", (user) => user.select("id", "firstName", "lastName"))
    .orderBy((report) => report.timestamp.desc());
  if (limit) {
    queryBuilder = queryBuilder.limit(limit);
  }
  return queryBuilder.all();
}, "child-reports");

export const getFamilyReports = query(async (familyId: string, limit?: number) => {
  "use server";
  await requireOwner();
  await assertFamilyExists(familyId);
  let queryBuilder = live(db.sessionReport)
    .where((report) => report.careSession.some({ familyId }))
    .include("child", (child) => child.select("id", "firstName", "lastName"))
    .include("careSession", (session) => session.select("id", "scheduledStart", "scheduledEnd"))
    .include("reportedBy", (user) => user.select("id", "firstName", "lastName"))
    .orderBy((report) => report.timestamp.desc());
  if (limit) {
    queryBuilder = queryBuilder.limit(limit);
  }
  return queryBuilder.all();
}, "family-reports");

export const getSessionReport = query(async (id: string) => {
  "use server";
  await requireOwner();
  const report = await live(db.sessionReport)
    .where({ id })
    .include("child")
    .include("careSession", (session) => session.include("family"))
    .include("reportedBy", (user) => user.select("id", "firstName", "lastName", "email"))
    .first();
  if (!report) throw new Error("Report not found");
  return report;
}, "session-report");

export const createSessionReport = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const careSessionId = String(formData.get("careSessionId"));
    const childId = String(formData.get("childId"));
    const type = String(formData.get("type")) as ReportType;
    const severity = String(formData.get("severity")) as ReportSeverity;
    const title = String(formData.get("title"));
    const description = String(formData.get("description"));
    const timestamp = String(formData.get("timestamp"));
    const actionTaken = String(formData.get("actionTaken") || "");
    const followUpNeeded = formData.get("followUpNeeded") === "true";
    const reportedById = String(formData.get("reportedById") || "");

    if (!title) {
      return new Error("Title is required");
    }

    if (!description) {
      return new Error("Description is required");
    }

    if (!careSessionId) {
      return new Error("Care session is required");
    }

    if (!childId) {
      return new Error("Child is required");
    }

    await requireSessionFamilyAccess(careSessionId);
    await requireChildAccess(childId);

    await db.sessionReport.create({
      careSessionId,
      childId,
      type,
      severity,
      title,
      description,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
      actionTaken: actionTaken || null,
      followUpNeeded,
      reportedById: reportedById || null,
    });

    const session = await live(db.careSession).where({ id: careSessionId }).select("familyId").first();

    if (session && (severity === "SEVERE" || followUpNeeded)) {
      await notifyIncidentReport({
        familyId: session.familyId,
        careSessionId,
        title,
        body: description,
        severity,
        followUpNeeded,
      });
    }

    return serverRedirect(`/families/${session?.familyId}/sessions/${careSessionId}`);
  } catch (err) {
    console.error("Error creating session report:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create report");
  }
});

export const updateSessionReport = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const type = String(formData.get("type")) as ReportType;
    const severity = String(formData.get("severity")) as ReportSeverity;
    const title = String(formData.get("title"));
    const description = String(formData.get("description"));
    const timestamp = String(formData.get("timestamp"));
    const actionTaken = String(formData.get("actionTaken") || "");
    const followUpNeeded = formData.get("followUpNeeded") === "true";

    if (!title) {
      return new Error("Title is required");
    }

    if (!description) {
      return new Error("Description is required");
    }

    await db.sessionReport.where({ id }).updateFirst({
      type,
      severity,
      title,
      description,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
      actionTaken: actionTaken || null,
      followUpNeeded,
    });

    return reload();
  } catch (err) {
    console.error("Error updating session report:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update report");
  }
});

export const deleteSessionReport = action(async (id: string) => {
  "use server";
  await requireOwner();
  try {
    await softDelete(db.sessionReport, id);
    return reload();
  } catch (err) {
    console.error("Error deleting session report:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete report");
  }
});

export const getFollowUpReports = query(async () => {
  "use server";
  await requireOwner();
  const reports = await live(db.sessionReport)
    .where({ followUpNeeded: true })
    .include("child", (child) => child.select("id", "firstName", "lastName"))
    .include("careSession", (session) =>
      session.include("family", (family) => family.select("id", "familyName")),
    )
    .include("reportedBy", (user) => user.select("id", "firstName", "lastName"))
    .orderBy((report) => report.timestamp.desc())
    .all();
  return reports;
}, "follow-up-reports");

export const getRecentReports = query(async (limit: number = 10) => {
  "use server";
  await requireOwner();
  const reports = await live(db.sessionReport)
    .include("child", (child) => child.select("id", "firstName", "lastName"))
    .include("careSession", (session) =>
      session.include("family", (family) => family.select("id", "familyName")),
    )
    .include("reportedBy", (user) => user.select("id", "firstName", "lastName"))
    .orderBy((report) => report.timestamp.desc())
    .limit(limit)
    .all();
  return reports;
}, "recent-reports");

export const getReportLog = query(async () => {
  "use server";
  await requireOwner();
  const reports = await live(db.sessionReport)
    .include("child", (child) => child.select("id", "firstName", "lastName"))
    .include("careSession", (session) =>
      session.include("family", (family) => family.select("id", "familyName")),
    )
    .include("reportedBy", (user) => user.select("id", "firstName", "lastName"))
    .orderBy((report) => report.timestamp.desc())
    .all();
  return reports;
}, "report-log");
