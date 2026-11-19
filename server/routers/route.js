import { Router } from "express";
import { getCurrentUser, login, logout, register } from "../controllers/user.js";
import { createAssessment, getAssessment } from "../controllers/assessment.js";
import { askCareerAI, careerGuidanceAI, completedRoadmapStep, generateRoadmapQuiz, roadmapAI, skillGapAI } from "../controllers/aiController.js";

export const router = Router()
router.route("/register").post(register)
router.route("/login").post(login)
router.route("/logout").post(logout)
router.route("/me").get(getCurrentUser)
router.route("/assessment").post(createAssessment)
router.route("/assessment").get(getAssessment)
router.route("/ai/career-guidance").get(careerGuidanceAI)
router.route("/ai/skill-gap").get(skillGapAI)
router.route("/ai/roadmap").get(roadmapAI)
router.route("/ai/roadmap/complete").put(completedRoadmapStep)
router.route("/ai/ask").post(askCareerAI)
router.route("/ai/roadmap/generate-quiz").post(generateRoadmapQuiz)