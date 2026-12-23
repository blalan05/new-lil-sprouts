/**
 * Script to fix timezone offset issues in care sessions
 *
 * This script adjusts scheduledStart and scheduledEnd times by adding the timezone offset
 * to convert from incorrectly stored UTC times to correct UTC times.
 *
 * Usage: node scripts/fix-timezone-offset.mjs [timezone-offset-hours]
 * Example: node scripts/fix-timezone-offset.mjs -6  (for UTC-6, Central Time)
 *
 * IMPORTANT: This assumes all times were stored incorrectly by the server's timezone.
 * If your server is in UTC and you're in UTC-6, times were stored 6 hours early.
 * So we need to ADD 6 hours to fix them.
 */

import { resolve } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import { Pool } from "pg";
import { config } from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

config({ path: resolve(__dirname, "..", ".env") });

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.error("❌ DATABASE_URL environment variable is not set");
  process.exit(1);
}

const pool = new Pool({
  connectionString: dbUrl,
  ssl: dbUrl.includes("sslcert=") || dbUrl.includes("sslrootcert=")
    ? {
        rejectUnauthorized: false,
      }
    : false,
});

async function fixTimezoneOffset(offsetHours) {
  console.log(`\n🔧 Fixing timezone offset: ${offsetHours} hours`);
  console.log(`   This will ADD ${offsetHours} hours to all scheduledStart and scheduledEnd times\n`);

  const { rows: sessions } = await pool.query(
    'SELECT id, "scheduledStart", "scheduledEnd" FROM "CareSession"',
  );

  console.log(`Found ${sessions.length} care sessions to process\n`);

  let updated = 0;
  let errors = 0;
  const offsetMs = offsetHours * 60 * 60 * 1000;

  for (const session of sessions) {
    try {
      const newStart = new Date(new Date(session.scheduledStart).getTime() + offsetMs);
      const newEnd = new Date(new Date(session.scheduledEnd).getTime() + offsetMs);

      await pool.query(
        'UPDATE "CareSession" SET "scheduledStart" = $1, "scheduledEnd" = $2 WHERE id = $3',
        [newStart, newEnd, session.id],
      );

      updated++;

      if (updated % 10 === 0) {
        console.log(`   Updated ${updated}/${sessions.length} sessions...`);
      }
    } catch (error) {
      console.error(`   ❌ Error updating session ${session.id}:`, error.message);
      errors++;
    }
  }

  console.log(`\n✅ Done!`);
  console.log(`   Updated: ${updated} sessions`);
  if (errors > 0) {
    console.log(`   Errors: ${errors} sessions`);
  }
}

const offsetHours = process.argv[2] ? parseInt(process.argv[2]) : null;

if (offsetHours === null || isNaN(offsetHours)) {
  console.error("❌ Please provide timezone offset in hours");
  console.error("   Example: node scripts/fix-timezone-offset.mjs -6  (for UTC-6)");
  console.error("   Example: node scripts/fix-timezone-offset.mjs -8  (for UTC-8)");
  process.exit(1);
}

console.log("\n⚠️  WARNING: This will modify all care session times in the database!");
console.log(`   Timezone offset: ${offsetHours} hours`);
console.log(`   This will ADD ${offsetHours} hours to all scheduledStart and scheduledEnd times`);
console.log("\n   Press Ctrl+C to cancel, or wait 5 seconds to continue...\n");

setTimeout(async () => {
  try {
    await fixTimezoneOffset(offsetHours);
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Fatal error:", error);
    await pool.end();
    process.exit(1);
  }
}, 5000);
