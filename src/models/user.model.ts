import mongoose, { Schema, HydratedDocument } from "mongoose";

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
const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true, select: false }, // it will bot be returned in queries by default
  },
  { timestamps: true }
);
//Converting mongoose document to JSON object that can be sent to client
userSchema.set("toJSON", {
  versionKey: false, // removes mongoose version key(not usable for client)
  transform: (_doc, ret) => {
    const { _id, passwordHash, ...rest } = ret as any;
    return { id: _id.toString(), ...rest };
  },
});

export type UserType = mongoose.InferSchemaType<typeof userSchema>; // base (has _id, passwordHash)
export type UserDoc = HydratedDocument<UserType>; // Mongoose document

// DTO (Data Transfer Object), this is the document Im sending to client
export type UserDTO = Omit<UserType, "passwordHash"> & { id: string };
export const UserModel = mongoose.model<UserType>("User", userSchema);

//Check/investigate the third option, the best for methods
