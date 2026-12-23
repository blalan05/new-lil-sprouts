import { action, query } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { countRows, db } from "./db";
import { requireUser } from "./auth";
import { getSession } from "./server";

async function currentUserId(): Promise<string | null> {
  const session = await getSession();
  return session.data?.userId ?? null;
}

export const getMyNotifications = query(async (limit = 20) => {
  "use server";
  // Soft-auth: never redirect from shell queries (avoids SSR hangs on /login).
  const userId = await currentUserId();
  if (!userId) return [];
  return db.notification
    .where({ userId })
    .orderBy((notification) => notification.createdAt.desc())
    .limit(limit)
    .all();
}, "my-notifications");

export const getUnreadCount = query(async () => {
  "use server";
  const userId = await currentUserId();
  if (!userId) return 0;
  return countRows(db.notification.where({ userId, read: false }));
}, "unread-notification-count");

export const markNotificationRead = action(async (id: string) => {
  "use server";
  const user = await requireUser();
  await db.notification.where({ id, userId: user.id }).updateAndCount({ read: true });
  return reload();
});

export const markAllNotificationsRead = action(async () => {
  "use server";
  const user = await requireUser();
  await db.notification.where({ userId: user.id, read: false }).updateAndCount({ read: true });
  return reload();
});
