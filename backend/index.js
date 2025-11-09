import express from "express";
import mongoose from "mongoose";
import notesRoutes from "./src/routes/notesRoutes.js";
import connectDB from "./src/config/db.js";
import rateLimiter from "./src/middleware/rateLimiter.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
}));
app.use(rateLimiter);

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/api/notes", notesRoutes);
connectDB().then(() => {
  app.listen(5001, () => {
    console.log("server running in port 5001");
  });
});
