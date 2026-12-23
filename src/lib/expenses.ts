import { action, query } from "@solidjs/router";
import { reload } from "@solidjs/web";
import { db, live, softDelete } from "./db";
import { requireOwner, requireSessionFamilyAccess, assertFamilyExists } from "./auth";
import { parseMoney, sumMoney, roundMoney, serializeMoneyDeep } from "./money";
import { parseFormDate } from "./datetime";

// Get all expenses for a session
export const getSessionExpenses = query(async (sessionId: string) => {
  "use server";
  await requireOwner();
  await requireSessionFamilyAccess(sessionId);
  const expenses = await live(db.sessionExpense)
    .where({ sessionId })
    .orderBy((expense) => expense.createdAt.desc())
    .all();
  return serializeMoneyDeep(expenses);
}, "session-expenses");

// Create a new expense
export const createExpense = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const sessionId = String(formData.get("sessionId"));
    const description = String(formData.get("description"));
    const amount = String(formData.get("amount"));
    const category = String(formData.get("category") || "");
    const notes = String(formData.get("notes") || "");

    if (!sessionId || !description || !amount) {
      return new Error("Session ID, description, and amount are required");
    }

    await requireSessionFamilyAccess(sessionId);

    const expense = await db.sessionExpense.create({
      sessionId,
      description,
      amount: parseMoney(amount),
      category: category || null,
      notes: notes || null,
    });

    return { success: true, expense };
  } catch (err) {
    console.error("Error creating expense:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create expense");
  }
});

// Update an expense
export const updateExpense = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const description = String(formData.get("description"));
    const amount = String(formData.get("amount"));
    const category = String(formData.get("category") || "");
    const notes = String(formData.get("notes") || "");

    if (!description || !amount) {
      return new Error("Description and amount are required");
    }

    const existing = await live(db.sessionExpense).where({ id }).select("sessionId").first();
    if (!existing) {
      return new Error("Expense not found");
    }
    await requireSessionFamilyAccess(existing.sessionId);

    await db.sessionExpense.where({ id }).updateFirst({
      description,
      amount: parseMoney(amount),
      category: category || null,
      notes: notes || null,
    });

    return { success: true };
  } catch (err) {
    console.error("Error updating expense:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update expense");
  }
});

// Delete an expense
export const deleteExpense = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));

    const existing = await live(db.sessionExpense).where({ id }).select("sessionId").first();
    if (!existing) {
      return new Error("Expense not found");
    }
    await requireSessionFamilyAccess(existing.sessionId);

    await softDelete(db.sessionExpense, id);

    return { success: true };
  } catch (err) {
    console.error("Error deleting expense:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete expense");
  }
});

// Get total expenses for a session
export const getSessionExpenseTotal = query(async (sessionId: string) => {
  "use server";
  await requireOwner();
  await requireSessionFamilyAccess(sessionId);
  const expenses = await live(db.sessionExpense).where({ sessionId }).select("amount").all();

  return roundMoney(sumMoney(expenses.map((expense) => expense.amount)));
}, "session-expense-total");

// Get all standalone expenses (optionally filtered by family)
export const getExpenses = query(async (familyId?: string) => {
  "use server";
  await requireOwner();
  if (familyId) {
    await assertFamilyExists(familyId);
  }
  let queryBuilder = live(db.expense);
  if (familyId) {
    queryBuilder = queryBuilder.where({ familyId });
  }
  const expenses = await queryBuilder
    .include("family", (family) => family.select("id", "familyName"))
    .orderBy((expense) => expense.expenseDate.desc())
    .all();
  return serializeMoneyDeep(expenses);
}, "expenses");

// Get expenses for a specific date range (for reports)
export const getExpensesByDateRange = query(async (startDate: Date, endDate: Date, familyId?: string) => {
  "use server";
  await requireOwner();
  if (familyId) {
    await assertFamilyExists(familyId);
  }
  let queryBuilder = live(db.expense)
    .where((expense) => expense.expenseDate.gte(startDate))
    .where((expense) => expense.expenseDate.lte(endDate));
  if (familyId) {
    queryBuilder = queryBuilder.where({ familyId });
  }
  const expenses = await queryBuilder
    .include("family", (family) => family.select("id", "familyName"))
    .orderBy((expense) => expense.expenseDate.desc())
    .all();
  return serializeMoneyDeep(expenses);
}, "expenses-by-date-range");

// Create a standalone expense
export const createStandaloneExpense = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const description = String(formData.get("description"));
    const amount = String(formData.get("amount"));
    const category = String(formData.get("category") || "");
    const expenseDate = String(formData.get("expenseDate") || "");
    const familyId = String(formData.get("familyId") || "");
    const notes = String(formData.get("notes") || "");

    if (!description || !amount) {
      return new Error("Description and amount are required");
    }

    if (familyId) {
      await assertFamilyExists(familyId);
    }

    await db.expense.create({
      description,
      amount: parseMoney(amount),
      category: category || null,
      expenseDate: expenseDate ? parseFormDate(expenseDate) : new Date(),
      familyId: familyId || null,
      notes: notes || null,
    });

    return reload();
  } catch (err) {
    console.error("Error creating expense:", err);
    return new Error(err instanceof Error ? err.message : "Failed to create expense");
  }
});

// Update a standalone expense
export const updateStandaloneExpense = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    const description = String(formData.get("description"));
    const amount = String(formData.get("amount"));
    const category = String(formData.get("category") || "");
    const expenseDate = String(formData.get("expenseDate") || "");
    const familyId = String(formData.get("familyId") || "");
    const notes = String(formData.get("notes") || "");

    if (!id || !description || !amount) {
      return new Error("ID, description, and amount are required");
    }

    await db.expense.where({ id }).updateFirst({
      description,
      amount: parseMoney(amount),
      category: category || null,
      expenseDate: expenseDate ? parseFormDate(expenseDate) : new Date(),
      familyId: familyId || null,
      notes: notes || null,
    });

    return reload();
  } catch (err) {
    console.error("Error updating expense:", err);
    return new Error(err instanceof Error ? err.message : "Failed to update expense");
  }
});

// Delete a standalone expense
export const deleteStandaloneExpense = action(async (formData: FormData) => {
  "use server";
  await requireOwner();
  try {
    const id = String(formData.get("id"));
    if (!id) {
      return new Error("Expense ID is required");
    }

    await softDelete(db.expense, id);

    return reload();
  } catch (err) {
    console.error("Error deleting expense:", err);
    return new Error(err instanceof Error ? err.message : "Failed to delete expense");
  }
});
