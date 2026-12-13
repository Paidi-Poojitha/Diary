import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import diaryRoutes from "./routes/diaryRoutes.js";

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());
app.use("/api/diaries", diaryRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Diary backend is running!",
  });
});

const handleApiError = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body",
    });
  }

  console.error("Unhandled request error:", error);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

app.use(handleApiError);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB. Server was not started:", error);
    process.exitCode = 1;
  }
};

await startServer();