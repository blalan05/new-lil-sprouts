// Load .env file FIRST before anything else (PM2 doesn't load it automatically)
import { config } from "dotenv";
import { resolve } from "path";
if (process.env.NODE_ENV === "production") {
  const envPath = resolve(process.cwd(), ".env");
  const result = config({ path: envPath });
  if (result.error) {
    console.warn(`[DB] Warning: Could not load .env file: ${result.error.message}`);
  } else {
    console.log(`[DB] Loaded .env from: ${envPath}`);
  }
}

import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import { Pool } from "pg";
import { existsSync } from "fs";
import type { Contract } from "../prisma/contract.d.js";
import contractJson from "../prisma/contract.json" with { type: "json" };

export type DayOfWeek =
  | "SUNDAY"
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY";
export type RecurrencePattern = "ONCE" | "WEEKLY" | "BIWEEKLY" | "MONTHLY";
export type MemberRelationship =
  | "PARENT"
  | "GRANDPARENT"
  | "AUNT_UNCLE"
  | "SIBLING"
  | "BABYSITTER"
  | "NANNY"
  | "OTHER";
export type ReportType =
  | "INCIDENT"
  | "ACCIDENT"
  | "BEHAVIOR"
  | "MEAL"
  | "NAP"
  | "ACTIVITY"
  | "MEDICATION"
  | "MILESTONE"
  | "GENERAL";
export type ReportSeverity = "INFO" | "MINOR" | "MODERATE" | "SEVERE";
export type SessionStatus = "SCHEDULED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
export type Gender = "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";

// Resolve SSL certificate path before Prisma Client reads DATABASE_URL
function resolveDatabaseUrl() {
  const dbUrl = process.env.DATABASE_URL;

  console.log(`[DB] Initial DATABASE_URL check - contains slcert: ${dbUrl?.includes("slcert=")}`);

  if (!dbUrl?.includes("slcert=")) {
    return dbUrl;
  }

  const certPathMatch = dbUrl.match(/slcert=([^&]+)/);
  if (!certPathMatch) {
    console.error(`[DB] ❌ Could not extract certificate path from DATABASE_URL`);
    return dbUrl;
  }

  let certPath = decodeURIComponent(certPathMatch[1]);
  const originalCertPath = certPath;
  const cwd = process.cwd();

  console.log(`[DB] Original certificate path from env: ${originalCertPath}`);
  console.log(`[DB] Current working directory: ${cwd}`);

  const pathsToTry: string[] = [];

  if (certPath.startsWith("/")) {
    pathsToTry.push(certPath);
  } else {
    if (certPath.startsWith("../")) {
      pathsToTry.push(resolve(cwd, certPath));
    } else {
      pathsToTry.push(resolve(cwd, certPath));
    }

    pathsToTry.push(
      resolve(cwd, "lnpg-cert.crt"),
      resolve(cwd, "certs", "lnpg-cert.crt"),
      resolve(cwd, "..", "lnpg-cert.crt"),
      resolve(cwd, "..", "..", "lnpg-cert.crt"),
      "/etc/ssl/certs/lnpg-cert.crt",
      "/root/lnpg-cert.crt",
    );
  }

  console.log(`[DB] Trying certificate paths:`, pathsToTry);

  for (const testPath of pathsToTry) {
    if (existsSync(testPath)) {
      console.log(`[DB] ✅ SSL certificate found at: ${testPath}`);
      const urlPath = testPath.replace(/\\/g, "/");
      const updatedUrl = dbUrl.replace(/slcert=[^&]+/, `slcert=${encodeURIComponent(urlPath)}`);
      console.log(`[DB] ✅ Updated DATABASE_URL with resolved certificate path`);
      return updatedUrl;
    }
  }

  console.error(`[DB] ❌ SSL certificate not found!`);
  console.error(`[DB] ❌ Original path: ${originalCertPath}`);
  console.error(`[DB] ❌ Current working directory: ${cwd}`);
  console.error(`[DB] ❌ Tried ${pathsToTry.length} locations:`, pathsToTry);
  console.error(`[DB] ❌ Please ensure lnpg-cert.crt is deployed to your production server.`);
  console.error(`[DB] ❌ Recommended: Place certificate at ${resolve(cwd, "lnpg-cert.crt")}`);

  return dbUrl;
}

console.log(`[DB] ===== Database Connection Initialization =====`);
console.log(`[DB] NODE_ENV: ${process.env.NODE_ENV || "not set"}`);
console.log(`[DB] DATABASE_URL is set: ${!!process.env.DATABASE_URL}`);

const resolvedDatabaseUrl = resolveDatabaseUrl();
if (resolvedDatabaseUrl && resolvedDatabaseUrl !== process.env.DATABASE_URL) {
  process.env.DATABASE_URL = resolvedDatabaseUrl;
  console.log(`[DB] ✅ DATABASE_URL updated with resolved certificate path`);
} else {
  console.log(`[DB] DATABASE_URL unchanged (no certificate path resolution needed or failed)`);
}

const contract = contractFromJson<Contract>(contractJson);

function createPrismaClient() {
  const dbUrl = process.env.DATABASE_URL || "";
  if (!dbUrl) {
    console.error(`[DB] ❌ FATAL: DATABASE_URL is not set!`);
    throw new Error("DATABASE_URL environment variable is not set");
  }

  const maskedUrl = dbUrl.replace(/:([^:@]+)@/, ":****@");
  console.log(`[DB] Connecting to database: ${maskedUrl.split("?")[0]}...`);

  const pool = new Pool({
    connectionString: dbUrl,
    ssl: dbUrl.includes("sslcert=")
      ? {
          rejectUnauthorized: false,
        }
      : false,
  });

  return postgres({
    contract,
    pg: pool,
  });
}

type PrismaClientInstance = ReturnType<typeof createPrismaClient>;

const globalForPrisma = globalThis as typeof globalThis & {
  prismaGlobal?: PrismaClientInstance;
};

export const prisma: PrismaClientInstance =
  globalForPrisma.prismaGlobal ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prismaGlobal = prisma;
}

const models = prisma.orm.public;

/** Unfiltered collections, including soft-deleted rows. */
export const dbIncludingDeleted = {
  family: models.Family,
  child: models.Child,
  familyMember: models.FamilyMember,
  familyService: models.FamilyService,
  careSchedule: models.CareSchedule,
  careSession: models.CareSession,
  service: models.Service,
  payment: models.Payment,
  sessionReport: models.SessionReport,
  expense: models.Expense,
  sessionExpense: models.SessionExpense,
  document: models.Document,
  unavailability: models.Unavailability,
  user: models.User,
  notification: models.Notification,
  setting: models.Setting,
  transaction: prisma.transaction.bind(prisma),
};

/** Restrict a soft-delete model to rows that have not been deleted. */
export function live<T>(collection: T): T {
  return (collection as { where: (filter: (row: any) => T) => T }).where((row) =>
    row.deletedAt.isNull(),
  );
}

/** Default model collections. Soft-delete reads should go through live(). */
export const db = {
  family: models.Family,
  child: models.Child,
  familyMember: models.FamilyMember,
  familyService: models.FamilyService,
  careSchedule: models.CareSchedule,
  careSession: models.CareSession,
  service: models.Service,
  payment: models.Payment,
  sessionReport: models.SessionReport,
  expense: models.Expense,
  sessionExpense: models.SessionExpense,
  document: models.Document,
  unavailability: models.Unavailability,
  user: models.User,
  notification: models.Notification,
  setting: models.Setting,
  transaction: prisma.transaction.bind(prisma),
};

export async function countRows(collection: {
  aggregate: (fn: (agg: any) => any) => Promise<any>;
}): Promise<number> {
  const { total } = await collection.aggregate((agg: any) => ({ total: agg.count() }));
  return Number(total);
}

export async function softDelete(
  collection: {
    where: (filter: { id: string }) => {
      updateFirst: (data: { deletedAt: Date }) => Promise<unknown>;
    };
  },
  id: string,
): Promise<void> {
  await collection.where({ id }).updateFirst({ deletedAt: new Date() });
}
