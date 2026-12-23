import { action, query, revalidate } from "@solidjs/router";
import { countRows, db, live } from "./db";
import { requireUser } from "./auth";
import { hashPassword, verifyPassword } from "./password";
import { serverRedirect } from "./server-redirect";
import { authenticatedHomePath } from "./route-access";
import { roleCookieValue } from "./role-cookie";
import { setRoleCookie } from "~/server/role-cookie";
import {
  getSession,
  login,
  logout as logoutSession,
  register,
  validateEmail,
  validatePassword,
  validateUsername,
} from "./server";

export const getUser = query(async () => {
  "use server";
  const session = await getSession();
  const userId = session.data?.userId;
  if (userId === undefined) return null;

  const user = await db.user
    .where({ id: userId })
    .include("familyMember", (member) => member.select("familyId"))
    .first();
  if (!user) return null;

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    isOwner: user.isOwner,
    role: user.isOwner ? ("owner" as const) : ("parent" as const),
    familyId: user.familyMember?.familyId ?? null,
  };
}, "user");

export const updateUser = action(async (formData: FormData) => {
  "use server";
  const user = await requireUser();
  const userId = user.id;
  try {
    const firstName = String(formData.get("firstName") || "");
    const lastName = String(formData.get("lastName") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");

    if (!email) {
      return new Error("Email is required");
    }

    const existingUser = await db.user.where({ email }).first();
    if (existingUser && existingUser.id !== userId) {
      return new Error("Email is already in use");
    }

    await db.user.where({ id: userId }).updateFirst({
      firstName: firstName || null,
      lastName: lastName || null,
      email,
      phone: phone || null,
    });

    return serverRedirect("/account");
  } catch (err) {
    console.error("Error updating user:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update user");
  }
}, "update-user");

export const updatePassword = action(async (formData: FormData) => {
  "use server";
  const sessionUser = await requireUser();
  const userId = sessionUser.id;
  try {
    const currentPassword = String(formData.get("currentPassword"));
    const newPassword = String(formData.get("newPassword"));
    const confirmPassword = String(formData.get("confirmPassword"));

    if (!currentPassword || !newPassword || !confirmPassword) {
      return new Error("All password fields are required");
    }

    if (newPassword !== confirmPassword) {
      return new Error("New passwords do not match");
    }

    const passwordError = validatePassword(newPassword);
    if (passwordError) return new Error(passwordError);

    const user = await db.user.where({ id: userId }).first();
    if (!user || !verifyPassword(currentPassword, user.password)) {
      return new Error("Current password is incorrect");
    }

    await db.user.where({ id: userId }).updateFirst({
      password: hashPassword(newPassword),
    });

    return serverRedirect("/account");
  } catch (err) {
    console.error("Error updating password:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update password");
  }
}, "update-password");

export const loginOrRegister = action(async (formData: FormData) => {
  "use server";
  const username = String(formData.get("username")).trim();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password"));
  const loginType = String(formData.get("loginType"));

  let error = validateUsername(username) || validatePassword(password);
  if (error) return new Error(error);

  if (loginType !== "login") {
    const emailError = validateEmail(email);
    if (emailError) return new Error(emailError);

    const userCount = await countRows(db.user);
    if (userCount > 0) {
      return new Error("Registration is closed. Ask the owner for a parent account.");
    }
  }

  try {
    const user = await (loginType !== "login"
      ? register(username, email, password)
      : login(username, password));
    const session = await getSession();
    await session.update((d) => {
      d.userId = user.id;
    });
    await setRoleCookie(roleCookieValue(user.isOwner));
    revalidate(getUser.key);
    if (!user.isOwner) {
      const member = await live(db.familyMember).where({ userId: user.id }).select("familyId").first();
      return serverRedirect(authenticatedHomePath(false, member?.familyId ?? null));
    }
  } catch (err) {
    return err as Error;
  }
  return serverRedirect("/");
}, "login-or-register");

export const logout = action(async () => {
  "use server";
  await logoutSession();
  revalidate(getUser.key);
  return serverRedirect("/login");
}, "logout");
