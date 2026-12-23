import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import {
  defineConfig,
  postgres18,
  postgresDriver,
  prisma7Schema,
} from "@prisma/orm-postgres/config";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let databaseUrl = process.env.DATABASE_URL || "";

if (
  databaseUrl &&
  (databaseUrl.includes("sslcert=.") ||
    databaseUrl.includes("sslrootcert=.") ||
    databaseUrl.includes("sslkey=."))
) {
  databaseUrl = databaseUrl
    .replace(/sslcert=\.\/([^&]+)/g, (_match, path) => `sslcert=${resolve(__dirname, path)}`)
    .replace(/sslcert=([^\/][^&]+)/g, (match, path) =>
      path.startsWith("sslcert=/") ? match : `sslcert=${resolve(__dirname, path)}`,
    )
    .replace(/sslrootcert=\.\/([^&]+)/g, (_match, path) => `sslrootcert=${resolve(__dirname, path)}`)
    .replace(/sslrootcert=([^\/][^&]+)/g, (match, path) =>
      path.startsWith("sslrootcert=/") ? match : `sslrootcert=${resolve(__dirname, path)}`,
    )
    .replace(/sslkey=\.\/([^&]+)/g, (_match, path) => `sslkey=${resolve(__dirname, path)}`)
    .replace(/sslkey=([^\/][^&]+)/g, (match, path) =>
      path.startsWith("sslkey=/") ? match : `sslkey=${resolve(__dirname, path)}`,
    );
}

export default definePrismaConfig({
  orm: defineConfig({
    contract: prisma7Schema("prisma/schema.prisma", {
      requiredCapabilities: [...postgres18, ...postgresDriver],
    }),
    output: "src/prisma",
    db: {
      connection: databaseUrl,
    },
  }),
});
