import dotenv from "dotenv";
import { defineConfig } from "@prisma/config";

dotenv.config();

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "No se encontró DIRECT_URL ni DATABASE_URL en las variables de entorno.",
  );
}

export default defineConfig({
  datasource: {
    url: connectionString,
  },
});
