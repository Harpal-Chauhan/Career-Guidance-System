import { userModel } from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { isValidEmail, isValidName, isValidPassword, normalizeEmail, normalizeName, normalizeStringArray } from "../utils/validation.js";

const getJwtSecret = () => process.env.JWT_SECRET

// ================= REGISTER =================

export const register = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      education,
      otherEducation,
      careerInterest,
      otherCareer,
      skills,
      otherSkill,
      skillLevel,
      careerGoal,
      otherGoal,
      profileImage,
    } = req.body || {};

    const normalizedName = normalizeName(fullName);
    const normalizedEmail = normalizeEmail(email);
    const normalizedSkills = normalizeStringArray(skills);
    const normalizedOtherSkill = typeof otherSkill === "string" ? otherSkill.trim() : "";

    if (!normalizedName || !normalizedEmail || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Full name, email, and password are required.",
      });
    }

    if (!isValidName(normalizedName)) {
      return res.status(400).json({ success: false, message: "Full name must be between 2 and 80 characters." });
    }

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({
        success: false,
        message: "Password must be between 6 and 72 characters.",
      });
    }

    if (!education || !careerInterest || !skillLevel || !careerGoal || normalizedSkills.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please complete the required education, career, skill, and goal fields.",
      });
    }

    if (education === "Other" && !otherEducation?.trim()) {
      return res.status(400).json({ success: false, message: "Please specify your education." });
    }
    if (careerInterest === "Other" && !otherCareer?.trim()) {
      return res.status(400).json({ success: false, message: "Please specify your career interest." });
    }
    if (normalizedSkills.includes("Other") && !normalizedOtherSkill) {
      return res.status(400).json({ success: false, message: "Please specify your other skill." });
    }
    if (careerGoal === "Other" && !otherGoal?.trim()) {
      return res.status(400).json({ success: false, message: "Please specify your career goal." });
    }

    if (!getJwtSecret()) {
      console.error("JWT_SECRET is not configured.");
      return res.status(500).json({ success: false, message: "Server authentication is not configured. Please contact support." });
    }

    const existUser = await userModel.findOne({ email: normalizedEmail });

    if (existUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const hashPass = await bcrypt.hash(password, 10);

    const user = new userModel({
      fullName: normalizedName,
      email: normalizedEmail,
      password: hashPass,
      education,
      otherEducation: typeof otherEducation === "string" ? otherEducation.trim() : "",
      careerInterest,
      otherCareer: typeof otherCareer === "string" ? otherCareer.trim() : "",
      skills: normalizedSkills,
      otherSkill: normalizedOtherSkill,
      skillLevel,
      careerGoal,
      otherGoal: typeof otherGoal === "string" ? otherGoal.trim() : "",
      profileImage,
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
    });

  } catch (error) {
    console.error("Register error:", error);

    if (error?.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to register right now. Please try again.",
    });
  }
};


// ================= LOGIN =================

export const login = async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body || {};
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (!isValidPassword(password)) {
      return res.status(400).json({
        success: false,
        message: "Password must be between 6 and 72 characters.",
      });
    }

    if (!getJwtSecret()) {
      console.error("JWT_SECRET is not configured.");
      return res.status(500).json({ success: false, message: "Server authentication is not configured. Please contact support." });
    }

    const user = await userModel.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const checkPass = await bcrypt.compare(
      password,
      user.password
    );

    if (!checkPass) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      getJwtSecret(),
      {
        expiresIn: "7d",
      }
    );

    const maxAge = rememberMe
      ? 7 * 24 * 60 * 60 * 1000
      : 24 * 60 * 60 * 1000;

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge,
    });

    res.status(200).json({
      success: true,
      message: "Login successful",

      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        education: user.education,
        otherEducation: user.otherEducation,
        careerInterest: user.careerInterest,
        otherCareer: user.otherCareer,
        skills: user.skills,
        otherSkill: user.otherSkill,
        skillLevel: user.skillLevel,
        careerGoal: user.careerGoal,
        otherGoal: user.otherGoal,
        profileImage: user.profileImage,
      },
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to log in right now. Please try again.",
    });
  }
};



// ================= LOGOUT =================

export const logout = async (_req, res) => {
  const isProduction = process.env.NODE_ENV === "production";

  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
};

// ================= GET CURRENT USER =================

export const getCurrentUser = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "User not logged in",
      });
    }

    const decoded = jwt.verify(
      token,
      getJwtSecret()
    );

    const user = await userModel
      .findById(decoded.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    console.log(error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};