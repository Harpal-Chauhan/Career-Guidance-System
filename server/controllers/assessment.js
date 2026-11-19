import jwt from "jsonwebtoken";
import { assessmentModel } from "../models/assessmentModel.js";

const allowedCareerInterests = new Set([
  "Web Development",
  "AI / ML",
  "Data Science",
  "Cyber Security",
  "Mobile Development",
  "Other",
]);
const allowedSkillLevels = new Set(["Beginner", "Intermediate", "Advanced"]);
const allowedCareerGoals = new Set([
  "Full Stack Developer",
  "AI Engineer",
  "Data Scientist",
  "Cyber Security Specialist",
  "Mobile App Developer",
  "Other",
]);
const allowedSkills = new Set([
  "HTML", "CSS", "JavaScript", "React.js", "Node.js", "MongoDB",
  "Python", "AI / ML", "Other",
]);

const getAuthenticatedUserId = (req) => {
  const token = req.cookies?.token;
  if (!token) return { error: "User not logged in", status: 401 };
  if (!process.env.JWT_SECRET) return { error: "Server authentication is not configured.", status: 500 };

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded?.id) return { error: "Invalid or expired token", status: 401 };
    return { userId: decoded.id };
  } catch {
    return { error: "Invalid or expired token", status: 401 };
  }
};

const cleanText = (value, maxLength = 120) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const normalizeSkills = (value) => {
  if (!Array.isArray(value)) return null;
  const cleaned = value
    .filter((item) => typeof item === "string")
    .map((item) => item.trim())
    .filter((item, index, list) => item && list.findIndex((x) => x.toLowerCase() === item.toLowerCase()) === index);
  return cleaned;
};

export const createAssessment = async (req, res) => {
  const auth = getAuthenticatedUserId(req);
  if (auth.error) {
    return res.status(auth.status).json({ success: false, message: auth.error });
  }

  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const careerInterest = cleanText(body.careerInterest, 80);
    const otherCareer = cleanText(body.otherCareer, 120);
    const skills = normalizeSkills(body.skills);
    const otherSkill = cleanText(body.otherSkill, 500);
    const skillLevel = cleanText(body.skillLevel, 30);
    const careerGoal = cleanText(body.careerGoal, 100);
    const otherGoal = cleanText(body.otherGoal, 160);

    if (!allowedCareerInterests.has(careerInterest)) {
      return res.status(400).json({ success: false, message: "Please select a valid career interest." });
    }
    if (!allowedSkillLevels.has(skillLevel)) {
      return res.status(400).json({ success: false, message: "Please select a valid skill level." });
    }
    if (!allowedCareerGoals.has(careerGoal)) {
      return res.status(400).json({ success: false, message: "Please select a valid career goal." });
    }
    if (!skills || skills.length === 0 || skills.some((skill) => !allowedSkills.has(skill))) {
      return res.status(400).json({ success: false, message: "Select at least one valid skill." });
    }
    if (careerInterest === "Other" && !otherCareer) {
      return res.status(400).json({ success: false, message: "Please specify your career interest." });
    }
    if (careerGoal === "Other" && !otherGoal) {
      return res.status(400).json({ success: false, message: "Please specify your career goal." });
    }
    if (skills.includes("Other") && !otherSkill) {
      return res.status(400).json({ success: false, message: "Please specify your other skill." });
    }

    const data = {
      careerInterest,
      otherCareer: careerInterest === "Other" ? otherCareer : "",
      skills,
      otherSkill: skills.includes("Other") ? otherSkill : "",
      skillLevel,
      careerGoal,
      otherGoal: careerGoal === "Other" ? otherGoal : "",
      // Any assessment change invalidates AI outputs derived from the old answers.
      aiGuidance: null,
      skillGapAnalysis: null,
      roadmap: [],
      roadmapProgress: 0,
      careerRoadmaps: [],
    };

    let assessment = await assessmentModel.findOne({ userId: auth.userId });
    const isUpdate = Boolean(assessment);

    if (assessment) {
      Object.assign(assessment, data);
      assessment = await assessment.save();
    } else {
      assessment = await assessmentModel.create({ userId: auth.userId, ...data });
    }

    return res.status(200).json({
      success: true,
      message: isUpdate ? "Assessment updated successfully." : "Assessment submitted successfully.",
      assessment,
    });
  } catch (error) {
    console.error("Create assessment error:", error);
    if (error?.name === "ValidationError" || error?.name === "CastError") {
      return res.status(400).json({ success: false, message: "Please check your assessment details and try again." });
    }
    return res.status(500).json({ success: false, message: "Unable to save assessment right now. Please try again." });
  }
};

export const getAssessment = async (req, res) => {
  const auth = getAuthenticatedUserId(req);
  if (auth.error) {
    return res.status(auth.status).json({ success: false, message: auth.error });
  }

  try {
    const assessment = await assessmentModel
      .findOne({ userId: auth.userId })
      .sort({ updatedAt: -1, createdAt: -1 });

    if (!assessment) {
      return res.status(404).json({ success: false, message: "Assessment not found" });
    }

    return res.status(200).json({ success: true, assessment });
  } catch (error) {
    console.error("Get assessment error:", error);
    return res.status(500).json({ success: false, message: "Unable to load assessment right now. Please try again." });
  }
};
