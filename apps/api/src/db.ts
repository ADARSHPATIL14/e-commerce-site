import pg from "pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");

export const pool = new pg.Pool({ connectionString, connectionTimeoutMillis: 10_000 });

pool.on("error", (error) => {
  console.error("Idle PostgreSQL connection failed", "code" in error ? error.code : error.name);
});
