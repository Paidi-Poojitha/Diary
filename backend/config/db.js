import mongoose from "mongoose";

const MONGODB_URI = "mongodb://127.0.0.1:27017/diary_db";

const connectDB = async () => {
  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB connected successfully");
};

export default connectDB;
