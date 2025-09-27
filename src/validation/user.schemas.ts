import { z } from "zod";

export const UserCreateSchema = z.object({
  name: z.string().min(2, "Name min 2 chars").max(50),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password min 8 chars"),
});

// All fields are optionl for PUT
export const updateUserSchema = z
  .object({
    name: z.string().trim().min(2, "Name min 2 chars").max(50).optional(),
    email: z.string().trim().toLowerCase().email("Invalid email").optional(),
    password: z.string().min(8, "Password min 8 chars").optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "No fields to update",
  });
