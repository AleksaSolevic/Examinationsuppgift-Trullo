import { Router } from "express";
import {
  createTask,
  // getTasks,
  // getTaskById,
  // updateTask,
  // deleteTask,
} from "../controllers/task.controller.js";

const router = Router();

//Create a new task
router.post("/", createTask);

// //Get all tasks
// router.get("/", getTasks);

// //Get one task by id
// router.get("/:id", getTaskById);

// //Update task by id
// router.put("/:id", updateTask);

// //Delete task by id
// router.delete("/:id", deleteTask);

export default router;
