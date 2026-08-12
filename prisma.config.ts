import dotenv from "dotenv";
import { defineConfig } from "@prisma/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { Pool } from "@neondatabase/serverless";

dotenv.config();

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "No se encontró DIRECT_URL ni DATABASE_URL en las variables de entorno.",
  );
}

const pool = new Pool({ connectionString });

export default defineConfig({
  datasource: {
    url: connectionString,
  },
  adapter: () => new PrismaNeon(pool as any),
});
