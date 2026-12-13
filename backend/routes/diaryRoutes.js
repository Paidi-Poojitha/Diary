import { Router } from "express";
import {
  createDiary,
  deleteDiary,
  getAllDiaries,
  getDiaryById,
  updateDiary,
} from "../controllers/diaryController.js";

const router = Router();

router.post("/", createDiary);
router.get("/", getAllDiaries);
router.get("/:id", getDiaryById);
router.put("/:id", updateDiary);
router.delete("/:id", deleteDiary);

export default router;
