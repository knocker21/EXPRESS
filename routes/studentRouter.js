import express from "express";
import logger from "../middleware/logger.js";
import {
    getStudents,
    addStudents,
    UpdateStudent,
    deleteStudent
} from "../controller/studentController.js";

const router = express.Router();

router.get("/", getStudents);
router.post("/", addStudents);
router.put("/:id", UpdateStudent);
router.delete("/:id", deleteStudent);

export default router;