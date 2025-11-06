import type { Request, Response } from "express";
import {
  create,
  edit,
  getAll,
  getById,
  remove,
} from "../services/tasks.service";
import { AppError } from "../middleware/errors";

export async function createTask(req: Request, res: Response) {
  try {
    const { title, description } = req.body;

    const task = await create({ title, description });
    res
      .status(201)
      .json({
        success: true,
        message: "Task created successfully",
        data: task,
      });
  } catch (error) {
    if (error instanceof AppError) {
      if ("status" in error) {
        res
          .status(error.status)
          .json({ success: false, message: error.message });
      }
    } else {
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  }
}

export async function getAllTasks(req: Request, res: Response) {
  try {
    const tasks = await getAll();
    res
      .status(200)
      .json({
        success: true,
        message: "Tasks fetched successfully",
        data: tasks,
      });
  } catch (error) {
    if (error instanceof AppError) {
      if ("status" in error) {
        res
          .status(error.status)
          .json({ success: false, message: error.message });
      }
    } else {
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  }
}

export async function getTaskById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const task = await getById(id);
    res
      .status(200)
      .json({
        success: true,
        message: "Task fetched successfully",
        data: task,
      });
  } catch (error) {
    if (error instanceof AppError) {
      if ("status" in error) {
        res
          .status(error.status)
          .json({ success: false, message: error.message });
      }
    } else {
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  }
}

export async function updateTask(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { title, description, is_completed } = req.body;

    const task = await edit(id, { title, description, is_completed });
    res
      .status(200)
      .json({
        success: true,
        message: "Task updated successfully",
        data: task,
      });
  } catch (error) {
    if (error instanceof AppError) {
      if ("status" in error) {
        res
          .status(error.status)
          .json({ success: false, message: error.message });
      }
    } else {
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  }
}

export async function deleteTask(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const task = await remove(id);
    res
      .status(200)
      .json({
        success: true,
        message: "Task deleted successfully",
        data: task,
      });
  } catch (error) {
    if (error instanceof AppError) {
      if ("status" in error) {
        res
          .status(error.status)
          .json({ success: false, message: error.message });
      }
    } else {
      res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  }
}
