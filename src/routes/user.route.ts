import { Router } from "express";
import { validate } from "../middleware/validate.js";
import {
  UserCreateSchema,
  updateUserSchema,
} from "../validation/user.schemas.js";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  // deleteUser
} from "../controllers/user.controller.js";

const router = Router();

//create a new user
router.post("/", validate(UserCreateSchema), createUser);

//get all users
router.get("/", getUsers);

//Get one user by id
router.get("/:id", getUserById);

//Update user by id
router.put("/:id", validate(updateUserSchema), updateUser);

//Delete user by id, to be made
// router.delete("/:id", deleteUser);

export default router;
