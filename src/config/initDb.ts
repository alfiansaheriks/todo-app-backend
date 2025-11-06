import fs from "fs";
import path from "path";
import pool from "./db";

export async function initDb() {
  const filePath = path.resolve(__dirname, "../db/init.sql");
  const sql = fs.readFileSync(filePath, "utf8");

  try {
    console.log("Running SQL init script...");
    await pool.query(sql);
    console.log("Database initialized successfully!");
  } catch (error) {
    console.error("Error initializing database:", error);
  } finally {
    process.exit(0);
  }
}

initDb();
