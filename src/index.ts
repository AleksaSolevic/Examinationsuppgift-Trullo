import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";
import usersRouter from "./routes/user.route.js";
import tasksRouter from "./routes/task.route.js";

const app = express();
app.use(express.json());

app.use("/users", usersRouter);
app.use("/tasks", tasksRouter);
const PORT = Number(process.env.PORT) || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port:${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect to database:", err);
  });
