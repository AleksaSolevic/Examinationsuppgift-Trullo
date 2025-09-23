import mongoose from "mongoose";
import { Request, Response } from "express";
import { TaskModel } from "../models/task.model.js";
import { UserModel } from "../models/user.model.js";

//Create a new task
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
//Get all tasks
export const getTasks = async (_req: Request, res: Response) => {
  const tasks = await TaskModel.find().populate("assignedTo").lean();
  return res.json({ data: tasks });
};

//Get task by id
export const getTaskById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: { message: "Invalid id" } });
    }
    const task = await TaskModel.findById(id).populate("assignedTo");
    if (!task)
      return res.status(404).json({ error: { message: "Task not found" } });
    return res.json({ data: task });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ error: { message: "Internal server error" } });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: { message: "Invalid id" } });
    }
    const { title, description, status, assignedTo, finishedAt } = req.body;

    const updates: {
      title?: string;
      description?: string;
      status?: string;
      assignedTo?: string | null;
      finishedAt?: Date | null;
    } = {};

    if (title !== undefined) updates.title = String(title).trim();
    if (description !== undefined)
      updates.description = String(description).trim();
    if (status !== undefined) {
      if (!["to-do", "in progress", "blocked", "done"].includes(status)) {
        return res
          .status(400)
          .json({ error: { message: "Invalid status value" } });
      }
      updates.status = status;
      finishedAt === undefined && status === "done"
        ? (updates.finishedAt = new Date())
        : status !== "done"
        ? (updates.finishedAt = null)
        : null;
    }
    // if (finishedAt !== undefined) {
    //   if (finishedAt !== null && isNaN(Date.parse(finishedAt))) {
    //     return res
    //       .status(400)
    //       .json({ error: { message: "Invalid finishedAt value" } });
    //   }
    //   updates.finishedAt = finishedAt ? new Date(finishedAt) : null;
    // }
    if (assignedTo !== undefined) {
      if (assignedTo !== null) {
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
        updates.assignedTo = assignedTo;
      } else {
        updates.assignedTo = null;
      }
    }

    const task = await TaskModel.findByIdAndUpdate(id, updates, {
      new: true,
    }).populate("assignedTo");
    if (!task)
      return res.status(404).json({ error: { message: "Task not found" } });
    return res.json({ data: task });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ error: { message: "Internal server error" } });
  }
};

//   {
//     const { id } = req.params;

//     if (!mongoose.isValidObjectId(id))
//     {
//       return res.status(400).json({ error: { message: "Invalid id" } });
//     }

//     const { title, description, status, assignedTo, finishedAt } = req.body;

//     const updates: {
//       title?: string;
//       description?: string;
//       status?: string;
//       assignedTo?: string | null;
//       finishedAt?: Date | null;
//     } = {};

//     if (title !== undefined) updates.title = String(title).trim();
//     if (description !== undefined)
//       updates.description = String(description).trim();
//     if (status !== undefined)
//     {
//       if (!["to-do", "in progress", "blocked", "done"].includes(status))
//       {
//         return res
//           .status(400)
//           .json({ error: { message: "Invalid status value" } });
//       }
//       updates.status = status;
//     }
//     if (finishedAt !== undefined)
//   }
// }
