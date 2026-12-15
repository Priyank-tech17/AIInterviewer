import express from "express";

import {
    createSession,
    getSessions,
    getSessionById,
    deleteSession,
    submitAnswer,
    endSession
} from "../controllers/sessionController.js";

import { protect } from "../middleware/authMiddleware.js";
import { uploadSingleAudio } from "../middleware/uploadMiddleware.js";


const router = express.Router();


// Protect all session routes
router.use(protect);


// GET  /api/sessions
// Get all sessions
router.get("/", getSessions);


// POST /api/sessions
// Create a new interview session
router.post("/", createSession);


// GET /api/sessions/:id
// Get one session
router.get("/:id", getSessionById);


// DELETE /api/sessions/:id
// Delete a session
router.delete("/:id", deleteSession);


// POST /api/sessions/:id/submit-answer
// Submit audio or code answer
router.post(
    "/:id/submit-answer",
    uploadSingleAudio,
    submitAnswer
);


// POST /api/sessions/:id/end
// End the interview
router.post("/:id/end", endSession);


export default router;