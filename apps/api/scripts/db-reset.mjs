import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbDir = resolve(__dirname, "../db");

const connectionString = process.env.DATABASE_URL;
if (!connectionString || connectionString.includes("<paste")) {
  console.error("Error: DATABASE_URL is not set in .env");
  process.exit(1);
}

const pool = new pg.Pool({ connectionString });

try {
  const schemaSql = await readFile(resolve(dbDir, "schema.sql"), "utf8");
  const seedSql = await readFile(resolve(dbDir, "seed.sql"), "utf8");

  console.log("Applying db/schema.sql...");
  await pool.query(schemaSql);
  console.log("Applying db/seed.sql...");
  await pool.query(seedSql);
  console.log("Database reset complete.");
} finally {
  await pool.end();
}
