import mongoose, { Schema } from "mongoose";

//Can only be one of these values
export const TASK_STATUSES = [
  "to-do",
  "in progress",
  "blocked",
  "done",
] as const; //"as const" creates string litetal type from array elements( "to do" | "in progress" | "blocked" | "done")

export type TaskStatus = (typeof TASK_STATUSES)[number];

const taskSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    status: {
      type: String,
      enum: TASK_STATUSES,
      default: "to-do",
      required: true,
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User", default: null },
    finishedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

//Converting mongoose document to JSON object that can be sent to client, hidding version key and transforming id
taskSchema.set("toJSON", {
  versionKey: false,
  transform: (_doc, ret: any) => {
    const { _id, ...rest } = ret;
    return { id: _id.toString(), ...rest };
  },
});

export type TaskType = mongoose.InferSchemaType<typeof taskSchema>;
export const TaskModel = mongoose.model<TaskType>("Task", taskSchema);
