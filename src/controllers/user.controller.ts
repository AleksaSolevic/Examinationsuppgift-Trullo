//Check validation for name, email and password!!!
import mongoose from "mongoose";
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { UserModel } from "../models/user.model.js";
import { TaskModel } from "../models/task.model.js";
import { Types } from "mongoose";

//Number of salt rounds for bcrypt
const SALT = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;

//Hellper functions for validation for email
function isValidEmail(v: unknown): v is string {
  return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

//Create a new user
export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body ?? {};
    if (!name || !email || !password) {
      return res.status(400).json({
        error: {
          message: "name, email, password are required",
        },
      });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({
        error: { message: "Invalid email format" },
      });
    }
    if (String(password).length < 8) {
      return res.status(400).json({
        error: { message: "Password must be at least 8 chars" },
      });
    }
    const user = await UserModel.create({
      name: String(name),
      email: String(email).trim().toLowerCase(),
      passwordHash: await bcrypt.hash(String(password), SALT),
    });
    return res.status(201).json({ data: user });
  } catch (err: any) {
    if (err?.code === 11000) {
      return res
        .status(409)
        .json({ error: { message: "Email already in use" } });
    }
    console.error(err);
    return res
      .status(500)
      .json({ error: { message: "Internal server error" } });
  }
};

//Get all users
export const getUsers = async (_req: Request, res: Response) => {
  const users = await UserModel.find().lean();
  return res.json({ data: users });
};

//Get user by id
export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: { message: "Invalid id" } });
    }
    const user = await UserModel.findById(id);
    if (!user)
      return res.status(404).json({ error: { message: "User not found" } });
    return res.json({ data: user });
  } catch (err: any) {
    console.error(err);
    return res
      .status(500)
      .json({ error: { message: "Internal server error" } });
  }
};

//Update user by id
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: { message: "Invalid id" } });
    }

    const { name, email, password } = req.body;

    const updates: { name?: string; email?: string; passwordHash?: string } =
      {};
    if (name !== undefined) updates.name = name;
    if (email !== undefined) updates.email = email;
    if (password !== undefined)
      updates.passwordHash = await bcrypt.hash(password, SALT);

    const user = await UserModel.findByIdAndUpdate(
      id,
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    ).select("name email");

    if (!user) {
      return res.status(404).json({ error: { message: "User not found" } });
    }

    return res.json({
      data: { id: user._id.toString(), name: user.name, email: user.email },
    });
  } catch (err: any) {
    if (err?.code === 11000) {
      return res
        .status(409)
        .json({ error: { message: "Email already in use" } });
    }
    console.error("updateUser error:", {
      name: err?.name,
      code: err?.code,
      message: err?.message,
      errors: err?.errors,
    });
    return res
      .status(500)
      .json({ error: { message: "Internal server error" } });
  }
};
//Delete user by id, pay attention to tasks assigned to this user

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: { message: "Invalid id" } });
    }

    const user = await UserModel.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ error: { message: "User not found" } });
    }

    // Set assignedTo to null for tasks assigned to this user
    await TaskModel.updateMany(
      { assignedTo: new Types.ObjectId(id) },
      { $set: { assignedTo: null } }
    );

    return res.status(204).send("message: User deleted, tasks unassigned");
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ error: { message: "Internal server error" } });
  }
};
