import mongoose, { Schema } from "mongoose";

//Classic way of interface and userSchema, must pay attention on both interface and schema
// export interface User {
//   name: string;
//   email: string;
// }

// const userSchema = new Schema<User>({
//   name: { type: String, required: true },
//   email: { type: String, required: true },
// });

//Easier and shorter way where model is asynced and creates interface/Inline generics
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, minlength: 8 },
});
export type UserType = mongoose.InferSchemaType<typeof userSchema>;

export const UserModel = mongoose.model("User", userSchema);

//Check the third option, the mest for methods
