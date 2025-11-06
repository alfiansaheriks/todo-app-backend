import pool from "../config/db";
import type { TaskPayload, TaskEditPayload } from "../types/tasks.types";

export async function store({ title, description }: TaskPayload) {
  try {
    const result = await pool.query(
      "INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *",
      [title, description]
    );
    return result.rows[0];
  } catch (error) {
    console.error("Error creating task:", error);
    throw error;
  }
}

export async function findAll() {
  try {
    const result = await pool.query("SELECT * FROM tasks");
    return result.rows;
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error;
  }
}

export async function findById(id: string) {
  try {
    const result = await pool.query("SELECT * FROM tasks WHERE id = $1", [id]);
    return result.rows[0];
  } catch (error) {
    console.error("Error fetching task by ID:", error);
    throw error;
  }
}

export async function update(id: string, payload: TaskEditPayload) {
  try {
    const result = await pool.query(
      "UPDATE tasks SET title = $1, description = $2, is_completed = $3 WHERE id = $4 RETURNING *",
      [payload.title, payload.description, payload.is_completed, id]
    );
    return result.rows[0];
  } catch (error) {
    console.error("Error updating task:", error);
    throw error;
  }
}

export async function destroy(id: string) {
  try {
    const result = await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
    return result.rows[0];
  } catch (error) {
    console.error("Error deleting task:", error);
    throw error;
  }
}
