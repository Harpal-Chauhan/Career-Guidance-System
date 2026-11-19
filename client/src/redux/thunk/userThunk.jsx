import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = (import.meta.env.VITE_API || "http://localhost:5000/career-guidance").replace(/\/$/, "");

// ================= REGISTER =================

export const register = createAsyncThunk(
  "user/register",

  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API}/register`, formData, {
        withCredentials: true,
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: "Unable to connect to server",
        },
      );
    }
  },
);

// ================= LOGIN =================

export const login = createAsyncThunk(
  "user/login",

  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API}/login`, formData, {
        withCredentials: true,
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: "Unable to connect to server",
        },
      );
    }
  },
);

// ================= LOGOUT =================

export const logout = createAsyncThunk(
  "user/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API}/logout`, {}, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to contact logout endpoint.",
      );
    }
  },
);

// ================= GET CURRENT USER =================

export const getUser = createAsyncThunk(
  "user/getUser",

  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API}/me`, {
        withCredentials: true,
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: "Unable to get user",
        },
      );
    }
  },
);

// ================= CREATE ASSESSMENT =================

export const createAssessment = createAsyncThunk(
  "user/createAssessment",

  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API}/assessment`, formData, {
        withCredentials: true,
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: "Unable to submit assessment",
        },
      );
    }
  },
);

// ================= GET ASSESSMENT =================

export const getAssessment = createAsyncThunk(
  "user/getAssessment",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API}/assessment`, {
        withCredentials: true,
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: "Unable to get Assessment",
        },
      );
    }
  },
);

// ================= GET CAREER-GUIDANCE =================

export const getCareerGuidance = createAsyncThunk(
  "user/getCareerGuidance",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${API}/ai/career-guidance`, {
        withCredentials: true,
      });

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || {
          success: false,
          message: "Unable to career guidance",
        },
      );
    }
  },
);

// ================= GET SKILL-GAP =================

export const getSkillGap = createAsyncThunk(
  "user/getSkillGap",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API}/ai/skill-gap`, {
        withCredentials: true,
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get skill gap analysis",
      );
    }
  },
);

// ================= GET ROADMAP =================

export const getRoadmap = createAsyncThunk(
  "user/getRoadmap",
  async (career, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API}/ai/roadmap`, {
        params: {
          career,
        },
        withCredentials: true,
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get learning roadmap",
      );
    }
  },
);

// ================= COMPLETE ROADMAP STEP =================

export const completeRoadmapStep = createAsyncThunk(
  "user/completeRoadmapStep",
  async ({ stepIndex, career }, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${API}/ai/roadmap/complete`,
        {
          stepIndex,
          career,
        },
        {
          withCredentials: true,
        },
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to complete roadmap step",
      );
    }
  },
);

// ================= ROADMAP QUIZ =================

export const generateRoadmapQuiz = createAsyncThunk(
  "user/generateRoadmapQuiz",
  async (step, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API}/ai/roadmap/generate-quiz`,
        {
          title: step.title,
          description: step.description,
          content: step.content || [],
        },
        {
          withCredentials: true,
        },
      );

      return response.data.questions;
    } catch (error) {
      console.error(
        "Generate roadmap quiz error:",
        error.response?.data || error.message,
      );

      return rejectWithValue(
        error.response?.data?.message || "Failed to generate roadmap quiz.",
      );
    }
  },
);

// ================= ASK CAREER AI =================

export const askCareerAI = createAsyncThunk(
  "user/askCareerAI",
  async (question, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${API}/ai/ask`,
        {
          question,
        },
        {
          withCredentials: true,
        },
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get AI response",
      );
    }
  },
);
