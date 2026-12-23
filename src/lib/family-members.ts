import { action, query } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { db, live, softDelete, type MemberRelationship } from "./db";
import { requireOwner, assertFamilyExists, requireFamilyMemberAccess, assertFamilyMemberInFamily } from "./auth";
import { hashPassword } from "./password";
import { serverRedirect } from "./server-redirect";

export const getFamilyMembers = query(async (familyId: string) => {
  "use server";
  await requireOwner();
  await assertFamilyExists(familyId);
  const members = await live(db.familyMember)
    .where({ familyId })
    .include("user", (user) => user.select("id", "email", "username"))
    .orderBy((member) => member.lastName.asc())
    .all();
  return members;
}, "family-members");

export const getFamilyMember = query(async (id: string) => {
  "use server";
  await requireOwner();
  await requireFamilyMemberAccess(id);
  const member = await live(db.familyMember)
    .where({ id })
    .include("family")
    .include("user", (user) => user.select("id", "email", "username"))
    .first();
  if (!member) throw new Error("Family member not found");
  return member;
}, "family-member");

export const createFamilyMember = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const familyId = String(formData.get("familyId"));
    const firstName = String(formData.get("firstName"));
    const lastName = String(formData.get("lastName"));
    const relationship = String(formData.get("relationship")) as MemberRelationship;
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const canPickup = formData.get("canPickup") === "true";
    const allergies = String(formData.get("allergies") || "");
    const notes = String(formData.get("notes") || "");

    if (!firstName || !lastName) {
      return new Error("First and last name are required");
    }

    if (!relationship) {
      return new Error("Relationship is required");
    }

    await assertFamilyExists(familyId);

    await db.familyMember.create({
      familyId,
      firstName,
      lastName,
      relationship,
      email: email || null,
      phone: phone || null,
      canPickup,
      allergies: allergies || null,
      notes: notes || null,
    });

    return serverRedirect(`/families/${familyId}`);
  } catch (err) {
    console.error("Error creating family member:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create family member");
  }
});

export const updateFamilyMember = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const familyId = String(formData.get("familyId"));
    const firstName = String(formData.get("firstName"));
    const lastName = String(formData.get("lastName"));
    const relationship = String(formData.get("relationship")) as MemberRelationship;
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const canPickup = formData.get("canPickup") === "true";
    const allergies = String(formData.get("allergies") || "");
    const notes = String(formData.get("notes") || "");

    if (!firstName || !lastName) {
      return new Error("First and last name are required");
    }

    if (!relationship) {
      return new Error("Relationship is required");
    }

    await assertFamilyMemberInFamily(id, familyId);

    await db.familyMember.where({ id }).updateFirst({
      firstName,
      lastName,
      relationship,
      email: email || null,
      phone: phone || null,
      canPickup,
      allergies: allergies || null,
      notes: notes || null,
    });

    return serverRedirect(`/families/${familyId}`);
  } catch (err) {
    console.error("Error updating family member:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update family member");
  }
});

export const deleteFamilyMember = action(async (id: string) => {
  "use server";
  await requireOwner();
  try {
    await requireFamilyMemberAccess(id);
    await softDelete(db.familyMember, id);
    return reload();
  } catch (err) {
    console.error("Error deleting family member:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete family member");
  }
});

export const inviteFamilyMember = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const memberId = String(formData.get("memberId"));
    const username = String(formData.get("username"));
    const password = String(formData.get("password"));

    const member = await live(db.familyMember).where({ id: memberId }).first();

    if (!member) {
      return new Error("Family member not found");
    }

    if (!member.email) {
      return new Error("Family member must have an email address to receive an invite");
    }

    if (member.userId) {
      return new Error("This family member already has app access");
    }

    const existingUser = await db.user.where({ username }).first();
    if (existingUser) {
      return new Error("Username already exists");
    }

    const existingEmail = await db.user.where({ email: member.email }).first();
    if (existingEmail) {
      return new Error("Email already registered");
    }

    const user = await db.user.create({
      email: member.email,
      username,
      password: hashPassword(password),
      firstName: member.firstName,
      lastName: member.lastName,
      phone: member.phone,
      isOwner: false,
    });

    await db.familyMember.where({ id: memberId }).updateFirst({
      userId: user.id,
    });

    return { success: true, message: "Family member invited successfully" };
  } catch (err) {
    console.error("Error inviting family member:", err);
    return new Error(err instanceof Error ? err.message : "Failed to invite family member");
  }
});

export const revokeAccess = action(async (memberId: string) => {
  "use server";
  await requireOwner();
  try {
    const member = await live(db.familyMember)
      .where({ id: memberId })
      .include("user")
      .first();

    if (!member || !member.userId) {
      return new Error("Family member does not have app access");
    }

    await db.familyMember.where({ id: memberId }).updateFirst({
      userId: null,
    });

    if (member.user && !member.user.isOwner) {
      await db.user.where({ id: member.userId }).deleteFirst();
    }

    return reload();
  } catch (err) {
    console.error("Error revoking access:", err);
    return new Error(err instanceof Error ? err.message : "Failed to revoke access");
  }
});
