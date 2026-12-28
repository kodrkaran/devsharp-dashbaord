import { betterAuth } from "better-auth";
import type { D1Database } from "@cloudflare/workers-types";
import { Kysely } from "kysely";
import { D1Dialect } from "kysely-d1";

interface CreateAuthOptions {
  database: D1Database;
  secret: string;
  baseURL: string;
}

export function createAuth({ database, secret, baseURL }: CreateAuthOptions) {
  const db = new Kysely({
    dialect: new D1Dialect({ database }),
  });

  return betterAuth({
    database: {
      db,
      type: "sqlite",
    },
    secret,
    baseURL,
    emailAndPassword: { enabled: true },
  });
}
