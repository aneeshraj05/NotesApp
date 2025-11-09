import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config(); // ✅ Loads .env variables

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  }
};
export default connectDB;
