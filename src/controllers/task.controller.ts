import mongoose from "mongoose";
import { Request, Response } from "express";
import { TaskModel } from "../models/task.model.js";
import { UserModel } from "../models/user.model.js";

export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, status, assignedTo } = req.body;

    if (!title) {
      return res.status(400).json({ error: { message: "title is required" } });
    }
    if (
      status &&
      !["to-do", "in progress", "blocked", "done"].includes(status)
    ) {
      return res
        .status(400)
        .json({ error: { message: "Invalid status value" } });
    }
    if (description && typeof description !== "string") {
      return res
        .status(400)
        .json({ error: { message: "description must be a string" } });
    }

    const doc: any = {
      title: String(title).trim(),
      description: description ? String(description).trim() : "",
      status: status ?? "to-do",
      assignedTo: null,
    };

    if (assignedTo !== undefined && assignedTo !== null) {
      if (!mongoose.isValidObjectId(assignedTo)) {
        return res
          .status(400)
          .json({ error: { message: "Invalid assignedTo" } });
      }
      const exists = await UserModel.exists({ _id: assignedTo });
      if (!exists) {
        return res
          .status(400)
          .json({ error: { message: "Assigned user not found" } });
      }
      doc.assignedTo = assignedTo;
    }

    const task = await TaskModel.create(doc);
    return res.status(201).json({ data: task });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ error: { message: "Internal server error" } });
  }
};
