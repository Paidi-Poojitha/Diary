import mongoose from "mongoose";
import Diary from "../models/Diary.js";

const handleError = (res, error, message) => {
  console.error(message, error);
  return res.status(500).json({
    success: false,
    message,
  });
};

const isValidDiaryId = (id) => mongoose.isValidObjectId(id);
const isValidationError = (error) =>
  error instanceof mongoose.Error.ValidationError ||
  error instanceof mongoose.Error.CastError;

export const createDiary = async (req, res) => {
  const body = req.body;

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({
      success: false,
      message: "Invalid diary entry data",
    });
  }

  try {
    const { title, content, mood, entryDate } = body;
    const diaryData = { title, content, mood };
    if (entryDate !== undefined) {
      diaryData.entryDate = entryDate;
    }
    const diary = await Diary.create(diaryData);

    return res.status(201).json({
      success: true,
      data: diary,
    });
  } catch (error) {
    if (isValidationError(error)) {
      return res.status(400).json({
        success: false,
        message: "Invalid diary entry data",
        error: error.message,
      });
    }

    return handleError(res, error, "Failed to create diary entry");
  }
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getAllDiaries = async (req, res) => {
  const { search, mood, date = "all", sort = "latest" } = req.query;

  if (
    (search !== undefined && typeof search !== "string") ||
    (mood !== undefined && typeof mood !== "string") ||
    typeof date !== "string" ||
    !["all", "today", "week", "month"].includes(date) ||
    typeof sort !== "string" ||
    !["latest", "oldest"].includes(sort)
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid diary filters. Use date=all|today|week|month and sort=latest|oldest.",
    });
  }

  const filters = {};

  if (search?.trim()) {
    filters.title = { $regex: escapeRegex(search.trim()), $options: "i" };
  }

  if (mood && mood.toLowerCase() !== "all") {
    filters.mood = mood;
  }

  if (date !== "all") {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    if (date === "week") {
      const daysSinceMonday = (start.getDay() + 6) % 7;
      start.setDate(start.getDate() - daysSinceMonday);
    } else if (date === "month") {
      start.setDate(1);
    }

    const end = new Date(start);
    if (date === "today") {
      end.setDate(end.getDate() + 1);
    } else if (date === "week") {
      end.setDate(end.getDate() + 7);
    } else if (date === "month") {
      end.setMonth(end.getMonth() + 1);
    }

    filters.entryDate = { $gte: start, $lt: end };
  }

  try {
    const diaries = await Diary.find(filters).sort({
      entryDate: sort === "oldest" ? 1 : -1,
    });

    return res.status(200).json({
      success: true,
      data: diaries,
    });
  } catch (error) {
    return handleError(res, error, "Failed to retrieve diary entries");
  }
};

export const getDiaryById = async (req, res) => {
  const { id } = req.params;

  if (!isValidDiaryId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid diary ID",
    });
  }

  try {
    const diary = await Diary.findById(id);

    if (!diary) {
      return res.status(404).json({
        success: false,
        message: "Diary entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: diary,
    });
  } catch (error) {
    return handleError(res, error, "Failed to retrieve diary entry");
  }
};

export const updateDiary = async (req, res) => {
  const { id } = req.params;

  if (!isValidDiaryId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid diary ID",
    });
  }

  const updates = req.body;
  const allowedFields = ["title", "content", "mood", "entryDate"];

  if (
    !updates ||
    typeof updates !== "object" ||
    Array.isArray(updates) ||
    Object.keys(updates).length === 0 ||
    Object.keys(updates).some((field) => !allowedFields.includes(field))
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid diary update data",
    });
  }

  try {
    const diary = await Diary.findByIdAndUpdate(id, { $set: updates }, {
      new: true,
      runValidators: true,
    });

    if (!diary) {
      return res.status(404).json({
        success: false,
        message: "Diary entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: diary,
    });
  } catch (error) {
    if (isValidationError(error)) {
      return res.status(400).json({
        success: false,
        message: "Invalid diary update data",
        error: error.message,
      });
    }

    return handleError(res, error, "Failed to update diary entry");
  }
};

export const deleteDiary = async (req, res) => {
  const { id } = req.params;

  if (!isValidDiaryId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid diary ID",
    });
  }

  try {
    const diary = await Diary.findByIdAndDelete(id);

    if (!diary) {
      return res.status(404).json({
        success: false,
        message: "Diary entry not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Diary entry deleted successfully",
      data: diary,
    });
  } catch (error) {
    return handleError(res, error, "Failed to delete diary entry");
  }
};
