import dotenv from "dotenv";
import { defineConfig } from "@prisma/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { Pool } from "@neondatabase/serverless";

dotenv.config();

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaNeon(pool);

export default defineConfig({
  datasource: {
    url: connectionString,
  },
  adapter,
});
