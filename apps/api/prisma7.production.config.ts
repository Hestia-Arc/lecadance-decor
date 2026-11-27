import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ path: ".env.production" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["SUPABASE_DATABASE_URL"],
  },
});
