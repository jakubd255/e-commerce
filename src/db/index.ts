import { DrizzlePostgreSQLAdapter } from "@lucia-auth/adapter-drizzle";
import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import schema from "./schema";
import { sessions } from "./schema/sessions";
import { users } from "./schema/users";
import { Pool } from "pg";
import { initAdmin } from "./admin";

const client = new Pool({
    connectionString: process.env.DB_URL!,
});

const db = drizzle({client, schema});

export type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

export default db;

export const adapter = new DrizzlePostgreSQLAdapter(db, sessions, users);

initAdmin();