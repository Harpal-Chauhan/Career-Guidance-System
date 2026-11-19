import { assessmentModel } from "../models/assessmentModel.js";

import careerPrompt from "../prompts/careerPrompt.js";
import roadmapPrompt from "../prompts/roadmapPrompt.js";
import skillGapPrompt from "../prompts/skillGapPrompt.js";
import askCareerPrompt from "../prompts/askCareerPrompt.js";
import quizPrompt from "../prompts/quizPrompt.js";

import generateAIResponse from "../services/aiServices.js";
import jwt from "jsonwebtoken";

const getJwtSecret = () => process.env.JWT_SECRET;

const isAuthError = (error) =>
  error?.name === "JsonWebTokenError" || error?.name === "TokenExpiredError";

const parseAIJson = (response) => {
  if (typeof response !== "string") {
    throw new Error("AI response was not text.");
  }

  let cleaned = response
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  // Some models add a short sentence before or after the JSON object.
  const firstObject = cleaned.indexOf("{");
  const lastObject = cleaned.lastIndexOf("}");

  if (firstObject < 0 || lastObject <= firstObject) {
    throw new Error("AI response did not contain a JSON object.");
  }

  cleaned = cleaned.slice(firstObject, lastObject + 1);
  return JSON.parse(cleaned);
};

// ================= CAREER GUIDANCE AI =================

const calculateCareerMatch = (assessment, career) => {
  const userSkills = [
    ...(Array.isArray(assessment.skills) ? assessment.skills : []),
    ...(typeof assessment.otherSkill === "string" ? assessment.otherSkill.split(/[,;\n]+/) : []),
  ]
    .filter((skill) => typeof skill === "string")
    .map((skill) => skill.toLowerCase().trim())
    .filter((skill) => skill && skill !== "other");

  const requiredSkills = (Array.isArray(career?.skills) ? career.skills : [])
    .filter((skill) => typeof skill === "string")
    .map((skill) => skill.toLowerCase().trim())
    .filter(Boolean);

  const matchedSkills = requiredSkills.filter((skill) =>
    userSkills.includes(skill),
  );

  const skillScore = requiredSkills.length
    ? (matchedSkills.length / requiredSkills.length) * 40
    : 0;

  const interest =
    (assessment.careerInterest === "Other"
      ? assessment.otherCareer
      : assessment.careerInterest) || "";

  const goal =
    (assessment.careerGoal === "Other"
      ? assessment.otherGoal
      : assessment.careerGoal) || "";

  const careerTitle = typeof career?.title === "string" ? career.title.toLowerCase() : "";
  const careerDescription = typeof career?.description === "string" ? career.description.toLowerCase() : "";

  const interestText = interest.toLowerCase().trim();
  const goalText = goal.toLowerCase().trim();

  const interestScore =
    interestText &&
    (careerTitle.includes(interestText) ||
      interestText.includes(careerTitle) ||
      careerDescription.includes(interestText))
      ? 25
      : 0;

  const goalScore =
    goalText &&
    (careerTitle.includes(goalText) ||
      goalText.includes(careerTitle) ||
      careerDescription.includes(goalText))
      ? 25
      : 0;

  const level = (assessment.skillLevel || "").toLowerCase();

  const levelScore = level.includes("advanced")
    ? 10
    : level.includes("intermediate")
      ? 7
      : level.includes("beginner")
        ? 4
        : 0;

  return Math.round(
    Math.min(100, skillScore + interestScore + goalScore + levelScore),
  );
};

export const careerGuidanceAI = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "User not logged in",
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());

    const assessment = await assessmentModel
      .findOne({ userId: decoded.id })
      .sort({ createdAt: -1 });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found",
      });
    }

    // If AI guidance already exists, return saved guidance
    if (assessment.aiGuidance) {
      return res.status(200).json({
        success: true,
        assessment,
        guidance: assessment.aiGuidance,
      });
    }

    // Generate new AI guidance
    const prompt = careerPrompt(assessment);

    const response = await generateAIResponse(prompt);

    let guidance;

    try {
      guidance = parseAIJson(response);
    } catch (error) {
      console.log("AI JSON Parse Error:", error);
      console.log("AI Response:", response);

      return res.status(500).json({
        success: false,
        message: "AI returned an invalid response",
      });
    }

    if (!guidance || typeof guidance !== "object" || Array.isArray(guidance)) {
      return res.status(502).json({ success: false, message: "AI returned an invalid career guidance response. Please try again." });
    }

    // Calculate actual career match score when the model supplied a career object.
    if (guidance.recommendedCareer && typeof guidance.recommendedCareer === "object") {
      guidance.recommendedCareer.match = calculateCareerMatch(
        assessment,
        guidance.recommendedCareer,
      );
    }

    // Save AI guidance in MongoDB
    assessment.aiGuidance = guidance;
    await assessment.save();

    return res.status(200).json({
      success: true,
      assessment,
      guidance,
    });
  } catch (error) {
    console.error("Career guidance AI error:", error);
    if (isAuthError(error)) return res.status(401).json({ success: false, message: "Your session is invalid or expired. Please log in again." });
    return res.status(500).json({ success: false, message: "Unable to generate career guidance right now. Please try again." });
  }
};

// ================= SKILL GAP AI =================

export const skillGapAI = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "User not logged in",
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());

    const assessment = await assessmentModel
      .findOne({ userId: decoded.id })
      .sort({ createdAt: -1 });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found",
      });
    }

    // If Skill Gap AI already exists, return saved analysis
    if (assessment.skillGapAnalysis) {
      return res.status(200).json({
        success: true,
        assessment,
        analysis: assessment.skillGapAnalysis,
      });
    }

    // Generate new Skill Gap AI analysis
    const prompt = skillGapPrompt(assessment);

    const response = await generateAIResponse(prompt);

    let analysis;

    try {
      analysis = parseAIJson(response);
    } catch (error) {
      console.log("Skill Gap AI JSON Parse Error:", error);
      console.log("AI Response:", response);

      return res.status(500).json({
        success: false,
        message: "AI returned an invalid response",
      });
    }

    // Save Skill Gap AI analysis in MongoDB
    assessment.skillGapAnalysis = analysis;

    await assessment.save();

    return res.status(200).json({
      success: true,
      assessment,
      analysis,
    });
  } catch (error) {
    console.error("Skill gap AI error:", error);
    if (isAuthError(error)) return res.status(401).json({ success: false, message: "Your session is invalid or expired. Please log in again." });
    return res.status(500).json({ success: false, message: "Unable to generate skill gap analysis right now. Please try again." });
  }
};

// ================= ROADMAP AI =================

export const roadmapAI = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "User not logged in",
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());

    const assessment = await assessmentModel
      .findOne({ userId: decoded.id })
      .sort({ createdAt: -1 });

    const selectedCareer = typeof req.query.career === "string" ? req.query.career.trim() : "";

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found",
      });
    }

    const activeCareer = selectedCareer || (assessment.careerGoal === "Other" ? assessment.otherGoal : assessment.careerGoal);
    if (!activeCareer || typeof activeCareer !== "string" || activeCareer.length > 120) {
      return res.status(400).json({ success: false, message: "Please select a valid career goal." });
    }

    console.log("Active Career:", activeCareer);

    // Find roadmap for selected career
    const careerRoadmap = assessment.careerRoadmaps?.find(
      (item) => item.career === activeCareer,
    );

    // Check existing career-specific roadmap
    const hasValidRoadmap =
      careerRoadmap?.roadmap?.length > 0 &&
      careerRoadmap.roadmap.every(
        (item) =>
          item.description &&
          Array.isArray(item.content) &&
          item.content.length > 0,
      );

    if (hasValidRoadmap) {
      // Sync roadmap status with completed steps
      let foundCurrent = false;

      careerRoadmap.roadmap.forEach((item) => {
        if (item.completed) {
          item.status = "completed";
        } else if (!foundCurrent) {
          item.status = "current";
          foundCurrent = true;
        } else {
          item.status = "upcoming";
        }
      });

      // Calculate progress
      const completedSteps = careerRoadmap.roadmap.filter(
        (item) => item.completed,
      ).length;

      careerRoadmap.progress = Math.round(
        (completedSteps / careerRoadmap.roadmap.length) * 100,
      );

      // Update career roadmap in assessment
      const roadmapIndex = assessment.careerRoadmaps.findIndex(
        (item) => item.career === activeCareer,
      );

      if (roadmapIndex !== -1) {
        assessment.careerRoadmaps[roadmapIndex] = careerRoadmap;
      }

      await assessment.save();

      return res.status(200).json({
        success: true,
        assessment,
        careerGoal: activeCareer,
        roadmap: careerRoadmap.roadmap,
        roadmapProgress: careerRoadmap.progress,
      });
    }

    // ================= GENERATE NEW ROADMAP =================

    const prompt = roadmapPrompt(assessment, activeCareer);

    const response = await generateAIResponse(prompt);

    let roadmapData;

    try {
      roadmapData = parseAIJson(response);
    } catch (error) {
      console.log("Roadmap AI JSON Parse Error:", error);
      console.log("AI Response:", response);

      return res.status(500).json({
        success: false,
        message: "AI returned an invalid response",
      });
    }

    if (
      !Array.isArray(roadmapData?.roadmap) ||
      roadmapData.roadmap.length !== 5 ||
      !roadmapData.roadmap.every(
        (item) =>
          typeof item?.title === "string" &&
          item.title.trim() &&
          typeof item?.description === "string" &&
          Array.isArray(item?.content) &&
          item.content.length > 0
      )
    ) {
      return res.status(502).json({
        success: false,
        message: "AI returned an invalid roadmap. Please try again.",
      });
    }

    // Prepare roadmap
    const roadmap = roadmapData.roadmap.map((item, index) => ({
      title: item.title,
      description: item.description,
      content: Array.isArray(item.content) ? item.content : [],
      duration: item.duration,

      // First step is current
      status: index === 0 ? "current" : "upcoming",

      // New roadmap starts incomplete
      completed: false,
    }));

    // Save career-specific roadmap
    assessment.careerRoadmaps.push({
      career: activeCareer,
      roadmap,
      progress: 0,
    });

    await assessment.save();

    const updatedAssessment = assessment;

    return res.status(200).json({
      success: true,
      assessment: updatedAssessment,
      careerGoal: activeCareer,
      roadmap,
      roadmapProgress: 0,
    });
  } catch (error) {
    console.error("Roadmap AI error:", error);
    if (isAuthError(error)) return res.status(401).json({ success: false, message: "Your session is invalid or expired. Please log in again." });
    return res.status(500).json({ success: false, message: "Unable to generate the roadmap right now. Please try again." });
  }
};

export const generateRoadmapQuiz = async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "User not logged in",
      });
    }

    jwt.verify(token, getJwtSecret());

    const { title, description, content } = req.body || {};

    if (typeof title !== "string" || !title.trim() || typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Step title and description are required.",
      });
    }

    const prompt = quizPrompt({
      title,
      description,
      content: Array.isArray(content) ? content : [],
    });

    const response = await generateAIResponse(prompt);

    let questions;

    try {
      // Handle common AI response formats.
      let rawResponse =
        typeof response === "string"
          ? response
          : (response?.text ?? response?.content ?? response?.message ?? "");

      // If the AI already returned a parsed object, use it directly.
      if (typeof rawResponse !== "string") {
        questions = rawResponse;
      } else {
        // Remove Markdown code fences.
        rawResponse = rawResponse.replace(/```(?:json)?/gi, "").trim();

        // Extract the JSON array if the AI added extra text.
        const firstArray = rawResponse.indexOf("[");
        const lastArray = rawResponse.lastIndexOf("]");

        if (firstArray !== -1 && lastArray > firstArray) {
          rawResponse = rawResponse.slice(firstArray, lastArray + 1);
        }

        questions = JSON.parse(rawResponse);
      }

      // Support either an array or { questions: [...] }.
      if (!Array.isArray(questions) && Array.isArray(questions?.questions)) {
        questions = questions.questions;
      }

      // Also handle a JSON string nested inside an object.
      if (typeof questions === "string") {
        questions = JSON.parse(questions);
      }

      if (!Array.isArray(questions) && Array.isArray(questions?.questions)) {
        questions = questions.questions;
      }

      // Normalize and validate each question.
      if (Array.isArray(questions)) {
        questions = questions.map((question) => ({
          q: typeof question?.q === "string" ? question.q.trim() : "",
          o: Array.isArray(question?.o)
            ? question.o.map((option) =>
                typeof option === "string" ? option.trim() : "",
              )
            : [],
          a:
            typeof question?.a === "string" && question.a.trim() !== ""
              ? Number(question.a)
              : question?.a,
          e: typeof question?.e === "string" ? question.e.trim() : "",
        }));
      }
    } catch (parseError) {
      console.error(
        "Quiz JSON parsing failed:",
        parseError.message,
        "\nAI response:",
        response,
      );

      return res.status(502).json({
        success: false,
        message: "AI returned an invalid quiz format. Please try again.",
      });
    }

    const validQuiz =
      Array.isArray(questions) &&
      questions.length === 5 &&
      questions.every(
        (question) =>
          typeof question.q === "string" &&
          question.q.length > 0 &&
          Array.isArray(question.o) &&
          question.o.length === 4 &&
          question.o.every(
            (option) => typeof option === "string" && option.length > 0,
          ) &&
          Number.isInteger(question.a) &&
          question.a >= 0 &&
          question.a <= 3 &&
          typeof question.e === "string" &&
          question.e.length > 0,
      );

    if (!validQuiz) {
      console.error(
        "Invalid quiz structure received from AI:",
        JSON.stringify(questions, null, 2),
      );

      return res.status(502).json({
        success: false,
        message: "AI did not generate five valid questions. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error("Generate roadmap quiz error:", error);

    if (error?.name === "JsonWebTokenError" || error?.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Your session is invalid or expired. Please log in again.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to generate quiz. Please try again.",
    });
  }
};

// ================= COMPLETED ROADMAP STEP =================

export const completedRoadmapStep = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "User not logged in",
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());

    const { stepIndex, career } = req.body;

    const assessment = await assessmentModel
      .findOne({ userId: decoded.id })
      .sort({ createdAt: -1 });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: "Assessment not found",
      });
    }

    const activeCareer = career || assessment.careerGoal;

    // Find selected career roadmap
    const careerRoadmap = assessment.careerRoadmaps?.find(
      (item) => item.career === activeCareer,
    );

    if (!careerRoadmap?.roadmap?.length) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found for this career",
      });
    }

    // Validate step index
    if (
      !Number.isInteger(stepIndex) ||
      stepIndex < 0 ||
      stepIndex >= careerRoadmap.roadmap.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid roadmap step",
      });
    }

    // Complete selected step
    careerRoadmap.roadmap[stepIndex].completed = true;
    careerRoadmap.roadmap[stepIndex].status = "completed";

    // Find next incomplete step
    const nextStepIndex = careerRoadmap.roadmap.findIndex(
      (item, index) => index > stepIndex && !item.completed,
    );

    if (nextStepIndex !== -1) {
      careerRoadmap.roadmap[nextStepIndex].status = "current";
    }

    // Calculate progress
    const completedSteps = careerRoadmap.roadmap.filter(
      (item) => item.completed,
    ).length;

    careerRoadmap.progress = Math.round(
      (completedSteps / careerRoadmap.roadmap.length) * 100,
    );

    // Update career roadmap
    const roadmapIndex = assessment.careerRoadmaps.findIndex(
      (item) => item.career === activeCareer,
    );

    if (roadmapIndex !== -1) {
      assessment.careerRoadmaps[roadmapIndex] = careerRoadmap;
    }

    await assessment.save();

    return res.status(200).json({
      success: true,
      message: "Roadmap step completed",
      career: activeCareer,
      roadmap: careerRoadmap.roadmap,
      roadmapProgress: careerRoadmap.progress,
    });
  } catch (error) {
    console.error("Complete roadmap step error:", error);
    if (isAuthError(error)) return res.status(401).json({ success: false, message: "Your session is invalid or expired. Please log in again." });
    return res.status(500).json({ success: false, message: "Unable to update roadmap progress. Please try again." });
  }
};

// ================= ASK CAREER AI =================

export const askCareerAI = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "User not logged in",
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());

    const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";

    if (!question || question.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question (maximum 1000 characters).",
      });
    }

    const assessment = await assessmentModel
      .findOne({ userId: decoded.id })
      .sort({ createdAt: -1 });

    if (!assessment) {
      return res.status(400).json({
        success: false,
        message: "Assessment not found",
      });
    }

    const prompt = askCareerPrompt(assessment, question);

    const answer = await generateAIResponse(prompt);

    return res.status(200).json({
      success: true,
      answer: answer.trim(),
    });
  } catch (error) {
    console.error("Ask Career AI error:", error);
    if (isAuthError(error)) return res.status(401).json({ success: false, message: "Your session is invalid or expired. Please log in again." });
    return res.status(500).json({ success: false, message: "Unable to get an AI response right now. Please try again." });
  }
};
