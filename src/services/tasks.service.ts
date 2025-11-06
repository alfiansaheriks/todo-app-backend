import type { TaskEditPayload, TaskPayload } from "../types/tasks.types";
import {
  destroy,
  findAll,
  findById,
  store,
  update,
} from "../repositories/tasks.repository";
import { NotFoundError } from "../middleware/errors";

export async function create(payload: TaskPayload) {
  try {
    return await store(payload);
  } catch (error) {
    throw error;
  }
}

export async function getAll() {
  try {
    return await findAll();
  } catch (error) {
    throw error;
  }
}

export async function getById(id: string) {
  try {
    return await findById(id);
  } catch (error) {
    throw error;
  }
}

export async function edit(id: string, payload: TaskEditPayload) {
  try {
    const isValid = await findById(id);
    if (!isValid) {
      throw new NotFoundError("Task not found");
    }

    if (payload.title === undefined) {
      payload.title = isValid.title;
    }

    if (payload.description === undefined) {
      payload.description = isValid.description;
    }

    if (payload.is_completed === undefined) {
      payload.is_completed = isValid.is_completed;
    }

    return await update(id, payload);
  } catch (error) {
    throw error;
  }
}

export async function remove(id: string) {
  try {
    const isValid = await findById(id);
    if (!isValid) {
      throw new NotFoundError("Task not found");
    }

    return await destroy(id);
  } catch (error) {
    throw error;
  }
}
