import { dbIncludingDeleted } from "./db";

/** Soft-delete a family and all related records (preserves payment history). */
export async function cascadeSoftDeleteFamily(familyId: string): Promise<void> {
  const now = new Date();

  await dbIncludingDeleted.transaction(async (tx) => {
    const sessions = await tx.orm.public.CareSession.where({ familyId }).select("id").all();
    const sessionIds = sessions.map((session) => session.id);

    if (sessionIds.length > 0) {
      await tx.orm.public.SessionExpense.where((row) => row.sessionId.in(sessionIds)).updateAndCount({
        deletedAt: now,
      });
      await tx.orm.public.SessionReport.where((row) => row.careSessionId.in(sessionIds)).updateAndCount({
        deletedAt: now,
      });
      await tx.orm.public.Payment.where((row) => row.careSessionId.in(sessionIds)).updateAndCount({
        deletedAt: now,
      });
    }

    await tx.orm.public.CareSession.where({ familyId }).updateAndCount({ deletedAt: now });
    await tx.orm.public.CareSchedule.where({ familyId }).updateAndCount({ deletedAt: now });
    await tx.orm.public.Child.where({ familyId }).updateAndCount({ deletedAt: now });
    await tx.orm.public.FamilyMember.where({ familyId }).updateAndCount({ deletedAt: now });
    await tx.orm.public.Document.where({ familyId }).updateAndCount({ deletedAt: now });
    await tx.orm.public.Expense.where({ familyId }).updateAndCount({ deletedAt: now });
    await tx.orm.public.FamilyService.where({ familyId }).updateAndCount({ deletedAt: now });
    await tx.orm.public.Payment.where({ familyId }).updateAndCount({ deletedAt: now });
    await tx.orm.public.Family.where({ id: familyId }).updateFirst({ deletedAt: now });
  });
}
