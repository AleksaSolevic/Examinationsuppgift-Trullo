import mongoose, { Schema, Types, HydratedDocument } from "mongoose";

export const TASK_STATUSES = [
  "to-do",
  "in progress",
  "blocked",
  "done",
] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

interface Task {
  title: string;
  description: string;
  status: TaskStatus;
  assignedTo: Types.ObjectId | null;
  finishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<Task>(
  {
    title: { type: String, trim: true, required: true },
    description: { type: String, default: "" },
    status: {
      type: String,
      enum: TASK_STATUSES,
      default: "to-do",
      required: true,
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User", default: null },
    finishedAt: { type: Date, default: null }, // runtime default null
  },
  { timestamps: true }
);

taskSchema.pre("save", function (this: HydratedDocument<Task>, next) {
  if (this.isModified("status")) {
    if (this.status === "done" && !this.finishedAt)
      this.finishedAt = new Date();
    if (this.status !== "done") this.finishedAt = null;
  }
  next();
});

export const TaskModel = mongoose.model<Task>("Task", taskSchema);
