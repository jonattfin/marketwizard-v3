import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/app/database/schema";

const globalForDatabase = globalThis as typeof globalThis & {
  postgresClient?: ReturnType<typeof postgres>;
};

export function getDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL must be set to use the PostgreSQL database");
  }

  let client = globalForDatabase.postgresClient;
  if (!client) {
    client = postgres(connectionString);
    globalForDatabase.postgresClient = client;
  }

  return drizzle(client, { schema });
}
