import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js"
import taskRoutes from "./routes/taskRoutes.js";


dotenv.config();
const app = express();
app.use(express.json());

mongoose
  .connect(
    process.env.MONGO_URI,
    { dbName: "Task_Manager_API" }
  )
  .then(() => console.log("MongoDB Connected Successfully..."))
  .catch(() => console.log("MongoDB Connection Error !"));


  app.use('/api/users',userRoutes);

  
 app.use("/api/tasks", taskRoutes);


const PORT = process.env.PORT || 1000;
app.listen(PORT, () => console.log(`Server is running on ${PORT}`));
