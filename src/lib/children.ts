import { action, query } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { db, live, softDelete } from "./db";
import { requireOwner, assertFamilyExists, requireChildAccess, assertChildInFamily } from "./auth";
import { serverRedirect } from "./server-redirect";

export const getChildren = query(async (familyId: string) => {
  "use server";
  await requireOwner();
  await assertFamilyExists(familyId);
  const children = await live(db.child)
    .where({ familyId })
    .orderBy((child) => child.firstName.asc())
    .all();
  return children;
}, "children");

export const getChild = query(async (id: string) => {
  "use server";
  await requireOwner();
  await requireChildAccess(id);
  const child = await live(db.child)
    .where({ id })
    .include("family")
    .include("careSessions", (sessions) =>
      sessions.orderBy((session) => session.scheduledStart.desc()).limit(10),
    )
    .first();
  if (!child) throw new Error("Child not found");
  return child;
}, "child");

export const getAllChildren = query(async () => {
  "use server";
  await requireOwner();
  const children = await live(db.child)
    .include("family", (family) => family.select("id", "familyName"))
    .orderBy((child) => child.firstName.asc())
    .all();
  return children;
}, "all-children");

export const createChild = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const familyId = String(formData.get("familyId"));
    const firstName = String(formData.get("firstName"));
    const lastName = String(formData.get("lastName"));
    const dateOfBirth = String(formData.get("dateOfBirth"));
    const gender = String(formData.get("gender") || "");
    const allergies = String(formData.get("allergies") || "");
    const medications = String(formData.get("medications") || "");
    const specialNeeds = String(formData.get("specialNeeds") || "");
    const schoolName = String(formData.get("schoolName") || "");
    const schoolGrade = String(formData.get("schoolGrade") || "");
    const schoolTeacher = String(formData.get("schoolTeacher") || "");
    const notes = String(formData.get("notes") || "");

    if (!firstName || !lastName) {
      return new Error("First and last name are required");
    }

    if (!dateOfBirth) {
      return new Error("Date of birth is required");
    }

    await assertFamilyExists(familyId);

    await db.child.create({
      familyId,
      firstName,
      lastName,
      dateOfBirth: new Date(dateOfBirth),
      gender: (gender as any) || null,
      allergies: allergies || null,
      medications: medications || null,
      specialNeeds: specialNeeds || null,
      schoolName: schoolName || null,
      schoolGrade: schoolGrade || null,
      schoolTeacher: schoolTeacher || null,
      notes: notes || null,
    });

    return serverRedirect(`/families/${familyId}`);
  } catch (err) {
    console.error("Error creating child:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create child");
  }
});

export const updateChild = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const familyId = String(formData.get("familyId"));
    const firstName = String(formData.get("firstName"));
    const lastName = String(formData.get("lastName"));
    const dateOfBirth = String(formData.get("dateOfBirth"));
    const gender = String(formData.get("gender") || "");
    const allergies = String(formData.get("allergies") || "");
    const medications = String(formData.get("medications") || "");
    const specialNeeds = String(formData.get("specialNeeds") || "");
    const schoolName = String(formData.get("schoolName") || "");
    const schoolGrade = String(formData.get("schoolGrade") || "");
    const schoolTeacher = String(formData.get("schoolTeacher") || "");
    const notes = String(formData.get("notes") || "");

    if (!firstName || !lastName) {
      return new Error("First and last name are required");
    }

    if (!dateOfBirth) {
      return new Error("Date of birth is required");
    }

    await assertChildInFamily(id, familyId);

    await db.child.where({ id }).updateFirst({
      firstName,
      lastName,
      dateOfBirth: new Date(dateOfBirth),
      gender: (gender as any) || null,
      allergies: allergies || null,
      medications: medications || null,
      specialNeeds: specialNeeds || null,
      schoolName: schoolName || null,
      schoolGrade: schoolGrade || null,
      schoolTeacher: schoolTeacher || null,
      notes: notes || null,
    });

    return serverRedirect(`/families/${familyId}`);
  } catch (err) {
    console.error("Error updating child:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update child");
  }
});

export const deleteChild = action(async (id: string) => {
  "use server";
  await requireOwner();
  try {
    await requireChildAccess(id);
    await softDelete(db.child, id);
    return reload();
  } catch (err) {
    console.error("Error deleting child:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete child");
  }
});
