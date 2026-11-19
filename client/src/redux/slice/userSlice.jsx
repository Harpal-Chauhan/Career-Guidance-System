import { createSlice } from "@reduxjs/toolkit";

import {
  login,
  register,
  getUser,
  getCareerGuidance,
  getAssessment,
  getSkillGap,
  getRoadmap,
  completeRoadmapStep,
  createAssessment,
  askCareerAI,
} from "../thunk/userThunk";

const userSlice = createSlice({
  name: "user",

  initialState: {
    loading: false,
    user: null,
    error: null,

    // ASSESSMENT
    assessment: null,
    assessmentLoading: false,
    assessmentError: null,

    // SKILL-GAP AI
    skillGapAnalysis: null,
    skillGapLoading: false,
    skillGapError: null,

    // ROADMAP-AI
    roadmap: [],
    roadmapProgress: 0,
    roadmapCareerGoal: "",
    roadmapLoading: false,
    roadmapError: null,

    // CAREER-GUIDANCE AI
    careerGuidance: null,
    careerGuidanceLoading: false,
    careerGuidanceError: null,

    // SELECTED CAREER
    selectedCareer: null,

    // ASK CAREER AI
    askAILoading: false,
    askAIAnswer: "",
    askAIError: null
  },

  reducers: {
    updateUser: (state, action) => {
      state.user = action.payload;
    },

    setReduxSelectedCareer: (state, action) => {
      state.selectedCareer = action.payload
    },

    logoutUser: (state) => {
      state.user = null;
      state.error = null;
      state.loading = false;
      state.assessment = null;
      state.assessmentLoading = false;
      state.assessmentError = null;
      state.careerGuidance = null;
      state.careerGuidanceLoading = false;
      state.careerGuidanceError = null;
      state.selectedCareer = null;
      state.skillGapAnalysis = null;
      state.skillGapLoading = false;
      state.skillGapError = null;
      state.roadmap = [];
      state.roadmapProgress = 0;
      state.roadmapCareerGoal = "";
      state.roadmapLoading = false;
      state.roadmapError = null;
      state.askAILoading = false;
      state.askAIAnswer = "";
      state.askAIError = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // REGISTER
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload?.user) {
          state.user = action.payload.user;
        }
      })

      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGIN
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET CURRENT USER
      .addCase(getUser.pending, (state) => {
        state.loading = true;
      })

      .addCase(getUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })

      .addCase(getUser.rejected, (state) => {
        state.loading = false;
        state.user = null;
      })

      // CAREER-GUIDANCE AI
      .addCase(getCareerGuidance.pending, (state) => {
        state.careerGuidanceLoading = true;
        state.careerGuidanceError = null;
      })

      .addCase(getCareerGuidance.fulfilled, (state, action) => {
        state.careerGuidanceLoading = false;
        state.careerGuidanceError = null

        state.careerGuidance = action.payload.guidance;
        state.assessment = action.payload.assessment

        // Always restore AI recommended career
        state.selectedCareer = 
        action.payload.guidance?.recommendedCareer || null
      })

      .addCase(getCareerGuidance.rejected, (state, action) => {
        state.careerGuidanceLoading = false;
        state.careerGuidanceError = action.payload;
      })

      // CREATE / UPDATE ASSESSMENT

      .addCase(createAssessment.pending, (state) => {
        state.assessmentLoading = true;
        state.assessmentError = null;

        // Clear old roadmap immediately
        state.roadmap = [];
        state.roadmapProgress = 0;
        state.roadmapCareerGoal = "";
        state.roadmapError = null;
      })

      .addCase(createAssessment.fulfilled, (state, action) => {
        state.assessmentLoading = false;
        state.assessmentError = null;

        state.assessment = action.payload.assessment;

        // New assessment means old AI results are no longer valid
        state.careerGuidance = null;
        state.skillGapAnalysis = null;

        state.roadmap = [];
        state.roadmapProgress = 0;
        state.roadmapCareerGoal = "";
        state.roadmapLoading = false;
        state.roadmapError = null;
      })

      .addCase(createAssessment.rejected, (state, action) => {
        state.assessmentLoading = false;
        state.assessmentError = action.payload;
      })

      // ASSESSMENT
      .addCase(getAssessment.pending, (state) => {
        state.assessmentLoading = true;
        state.assessmentError = null;
      })

      .addCase(getAssessment.fulfilled, (state, action) => {
        state.assessmentLoading = false;
        state.assessment = action.payload.assessment;
      })

      .addCase(getAssessment.rejected, (state, action) => {
        state.assessmentLoading = false;
        state.assessmentError = action.payload;
      })

      // SKILL-GAP AI
      .addCase(getSkillGap.pending, (state) => {
        state.skillGapLoading = true;
        state.skillGapError = null;
      })

      .addCase(getSkillGap.fulfilled, (state, action) => {
        state.skillGapLoading = false;
        state.skillGapAnalysis = action.payload.analysis;
      })

      .addCase(getSkillGap.rejected, (state, action) => {
        state.skillGapLoading = false;
        state.skillGapError = action.payload;
      })

      // ROADMAP-AI
      .addCase(getRoadmap.pending, (state) => {
        state.roadmapLoading = true;
        state.roadmapError = null;

        // Don't show old roadmap while new roadmap is loading
        state.roadmap = [];
        state.roadmapProgress = 0;
        state.roadmapCareerGoal = ""
      })

      .addCase(getRoadmap.fulfilled, (state, action) => {
        state.roadmapLoading = false;
        state.roadmapError = null;

        const data = action.payload;

        state.roadmap = data?.roadmap || data?.assessment?.roadmap || [];

        state.roadmapProgress =
          data?.roadmapProgress ?? data?.assessment?.roadmapProgress ?? 0;

        state.roadmapCareerGoal =
          data?.careerGoal || data?.assessment?.careerGoal || "";
      })

      .addCase(getRoadmap.rejected, (state, action) => {
        state.roadmapLoading = false;
        state.roadmapError = action.payload;
      })

      // COMPLETE ROADMAP STEP
      .addCase(completeRoadmapStep.pending, (state) => {
        state.roadmapLoading = true,
        state.roadmapError = null
      })

      .addCase(completeRoadmapStep.fulfilled, (state, action) => {
        state.roadmapLoading = false,
        state.roadmapError = null,

        state.roadmap = action.payload.roadmap || []
        state.roadmapProgress = 
          action.payload.roadmapProgress ?? 0
      })

      .addCase(completeRoadmapStep.rejected, (state, action) => {
        state.roadmapLoading = false,
        state. roadmapError = 
          action.payload || "Failed to complete roadmap step"
      })

      // ASK CAREER AI
      .addCase(askCareerAI.pending, (state) => {
        state.askAILoading = true,
        state.askAIError = null
      })

      .addCase(askCareerAI.fulfilled, (state, action) => {
        state.askAILoading = false,
        state.askAIAnswer = action.payload.answer || ""
      })

      .addCase(askCareerAI.rejected, (state, action) => {
        state.askAILoading = false,
        state.askAIError = action.payload || "Failed to get AI response"
      })
  },
});

export const { updateUser, logoutUser, setReduxSelectedCareer } = userSlice.actions;

export default userSlice.reducer;
