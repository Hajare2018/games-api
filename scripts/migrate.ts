import * as dotenv from "dotenv";
dotenv.config();
import { AppDataSource } from "../src/database/data-source";

async function run() {
  try {
    await AppDataSource.initialize();
    console.log("Running migrations...");
    await AppDataSource.runMigrations();
    console.log("Migrations complete");
    await AppDataSource.destroy();
    process.exit(0);
  } catch (err) {
    console.error("Migration failed", err);
    process.exit(1);
  }
}

run();
