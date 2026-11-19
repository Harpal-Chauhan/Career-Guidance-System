import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import {
  BrainCircuit,
  Target,
  BookOpen,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Code2,
  Menu,
  Bell,
  CircleCheck,
  Zap,
} from "lucide-react";

import Sidebar from "../sidebar/Sidebar";
import {
  getAssessment,
  getCareerGuidance,
  getRoadmap,
  getSkillGap,
} from "../../redux/thunk/userThunk";
import { normalizeAssessmentSkills } from "../../utils/skills";

const toPercent = (value) => {
  if (value === null || value === undefined || value === "") return null;

  const parsed = Number.parseFloat(String(value).replace("%", "").trim());

  if (!Number.isFinite(parsed)) return null;

  return Math.min(100, Math.max(0, parsed));
};

const getSkillName = (item) => {
  if (typeof item === "string") return item;

  return item?.skill || item?.name || item?.title || "Skill";
};

const getText = (value, fallback = "") =>
  typeof value === "string" && value.trim() ? value.trim() : fallback;

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const {
    user,
    assessment,
    careerGuidance,
    skillGapAnalysis,
    roadmap,
    roadmapProgress,
    careerGuidanceLoading,
    skillGapLoading,
    roadmapLoading,
  } = useSelector((state) => state.user);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const activeMenu = location.pathname;

  useEffect(() => {
    dispatch(getAssessment());
    dispatch(getCareerGuidance());
    dispatch(getSkillGap());
    dispatch(getRoadmap());
  }, [dispatch]);

  // Career goal selected in Assessment
  const assessmentGoal = getText(
    assessment?.careerGoal ??
      assessment?.goal ??
      assessment?.career?.goal ??
      user?.careerGoal,
    "Career goal not set",
  );

  const otherGoal = getText(
    assessment?.otherGoal ?? assessment?.customCareerGoal,
    "",
  );

  const careerTitle =
    assessmentGoal.toLowerCase() === "other" && otherGoal
      ? otherGoal
      : assessmentGoal;

  const recommendedCareer =
    careerGuidance?.recommendedCareer ??
    careerGuidance?.recommendedCareers?.[0] ??
    null;

  // Prefer values saved in assessment
  const careerMatchValue = toPercent(
    assessment?.careerMatch ??
      assessment?.match ??
      assessment?.matchPercentage ??
      recommendedCareer?.match,
  );

  const careerMatchLabel =
    careerMatchValue === null ? "Not Available" : `${careerMatchValue}%`;

  const careerSalary = getText(
    assessment?.salary ?? assessment?.careerSalary ?? recommendedCareer?.salary,
    "Not Available",
  );

  const careerDemand =
    getText(assessment?.demand) ||
    getText(assessment?.careerDemand) ||
    getText(recommendedCareer?.demand) ||
    "Not Available";

  const careerGrowth =
    getText(assessment?.growth) ||
    getText(assessment?.careerGrowth) ||
    getText(recommendedCareer?.growth) ||
    "Not Available";

  const careerDescription = getText(
    recommendedCareer?.description ??
      assessment?.careerDescription ??
      assessment?.description,
    "Your selected career goal is taken from your assessment.",
  );

  // Keep Dashboard skill totals aligned with Profile and the saved assessment.
  const skills = normalizeAssessmentSkills(assessment);

  const careerSkills = Array.isArray(recommendedCareer?.skills)
    ? recommendedCareer.skills
    : [];

  const skillsToImprove = Array.isArray(careerGuidance?.skillsToImprove)
    ? careerGuidance.skillsToImprove
    : [];

  const recommendedSkills = Array.isArray(skillGapAnalysis?.recommendedSkills)
    ? skillGapAnalysis.recommendedSkills
    : [];

  const nextSteps = Array.isArray(careerGuidance?.nextSteps)
    ? careerGuidance.nextSteps
    : [];

  const roadmapItems = Array.isArray(roadmap) ? roadmap : [];

  const roadmapProgressValue = toPercent(roadmapProgress) ?? 0;

  const isLoading =
    Boolean(careerGuidanceLoading) ||
    Boolean(skillGapLoading) ||
    Boolean(roadmapLoading);

  const careerStatus =
    careerMatchValue === null
      ? "Not Available"
      : careerMatchValue >= 80
        ? "Excellent"
        : careerMatchValue >= 60
          ? "Good"
          : careerMatchValue >= 40
            ? "Average"
            : "Needs Improvement";

  const suggestions = useMemo(() => {
    const improve = skillsToImprove.slice(0, 2).map((item, index) => {
      const skill = getSkillName(item);

      const detail =
        typeof item === "object" && item !== null
          ? item.reason || item.description
          : "";

      return {
        id: `improve-${skill}-${index}`,
        icon: <Target size={20} />,
        title: `Improve ${skill}`,
        text:
          detail ||
          `Focus on ${skill} to strengthen your skills for your career goal.`,
      };
    });

    const learn = recommendedSkills.slice(0, 1).map((item, index) => {
      const skill = getSkillName(item);

      const detail =
        typeof item === "object" && item !== null
          ? item.reason || item.description
          : "";

      return {
        id: `learn-${skill}-${index}`,
        icon: <Code2 size={20} />,
        title: `Learn ${skill}`,
        text: detail || `Learn ${skill} to improve your career readiness.`,
      };
    });

    const steps = nextSteps.slice(0, 1).map((step, index) => ({
      id: `step-${index}`,
      icon: <BookOpen size={20} />,
      title: "Next Step",
      text:
        typeof step === "string"
          ? step
          : step?.title || step?.description || getSkillName(step),
    }));

    return [...improve, ...learn, ...steps];
  }, [skillsToImprove, recommendedSkills, nextSteps]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0EBDD] text-[#183A37]">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeMenu={activeMenu}
      />

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#183A37]/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="lg:ml-64">
        {/* Mobile and Tablet Header */}
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#183A37]/10 bg-[#F0EBDD]/95 px-4 py-4 backdrop-blur-md sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            aria-expanded={sidebarOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#183A37] shadow-sm transition hover:bg-[#91B879]/20"
          >
            <Menu size={23} />
          </button>

          <h1 className="text-lg font-bold text-[#183A37]">Dashboard</h1>

          <div className="h-10 w-10" />
        </div>

        <main className="min-h-screen px-4 pb-10 pt-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {/* Welcome Section */}
            <section className="mb-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="min-w-0">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C8D2B9] bg-[#E4E9D9] px-3 py-1.5 text-xs font-semibold text-[#183A37]">
                    <Sparkles size={14} className="text-[#527B50]" />
                    AI Career Platform
                  </div>

                  <h1 className="text-3xl font-bold tracking-tight text-[#183A37] sm:text-4xl lg:text-5xl">
                    Welcome back,
                    <span className="mt-1 block break-words text-[#527B50]">
                      {user?.fullName || "Career Explorer"}
                    </span>
                  </h1>

                  <p className="mt-3 max-w-2xl text-sm leading-6 text-[#647568] sm:text-base">
                    Track your progress, discover career opportunities and let
                    AI guide your next career step.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/assessment")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#183A37] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#183A37]/15 transition hover:bg-[#527B50] sm:w-fit"
                >
                  Start Assessment <ArrowRight size={17} />
                </button>
              </div>
            </section>

            {isLoading && (
              <div
                role="status"
                className="mb-6 rounded-xl border border-[#C8D2B9] bg-white p-4 text-sm text-[#527B50]"
              >
                Updating your career information...
              </div>
            )}

            {/* Main Hero */}
            <section className="relative overflow-hidden rounded-[26px] bg-[#183A37] p-5 text-white shadow-xl shadow-[#183A37]/15 sm:rounded-[28px] sm:p-8 lg:p-10">
              <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#527B50] opacity-50 blur-3xl" />
              <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#91B879] opacity-10 blur-3xl" />
              <div className="absolute -bottom-[100px] right-[-80px] h-80 w-80 rounded-full border-[35px] border-[#91B879]/15" />

              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_340px]">
                <div className="min-w-0">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#91B879]/30 bg-[#527B50] shadow-lg">
                    <BrainCircuit size={28} />
                  </div>

                  <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
                    Build Your Career
                    <span className="mt-1 block text-[#91B879]">
                      With AI Guidance
                    </span>
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[#F0EBDD]/80 sm:text-base">
                    Get personalized career recommendations, identify skill
                    gaps, follow your learning roadmap and prepare yourself for
                    your dream career.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => navigate("/career")}
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#F0EBDD] px-6 py-3 font-semibold text-[#183A37] transition hover:bg-[#91B879]"
                    >
                      Explore Careers <ArrowRight size={17} />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate("/roadmap")}
                      className="rounded-xl border border-white/20 bg-[#527B50]/50 px-6 py-3 font-semibold text-white transition hover:bg-[#527B50]"
                    >
                      View Roadmap
                    </button>
                  </div>
                </div>

                {/* Career Insight */}
                <div className="rounded-2xl border border-[#91B879]/20 bg-[#F0EBDD]/10 p-5 shadow-lg backdrop-blur-xl sm:p-6">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#91B879]/20 bg-[#91B879]/15 text-[#91B879]">
                      <Sparkles size={20} />
                    </div>

                    <div>
                      <h3 className="font-bold">AI Career Insight</h3>
                      <p className="text-xs text-[#F0EBDD]/70">
                        Based on your assessment
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#F0EBDD]/70">Your Career Goal</p>

                  <h3 className="mt-1 break-words text-2xl font-bold text-[#F0EBDD]">
                    {careerTitle}
                  </h3>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <span className="text-sm text-[#F0EBDD]/80">
                      Career Match
                    </span>
                    <span className="font-bold">{careerMatchLabel}</span>
                  </div>

                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-[#91B879] transition-all duration-500"
                      style={{
                        width: `${careerMatchValue ?? 0}%`,
                      }}
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <DarkInfoBox title="Demand" value={careerDemand} />
                    <DarkInfoBox title="Growth" value={careerGrowth} />
                  </div>
                </div>
              </div>
            </section>

            {/* Statistics */}
            <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <StatCard
                icon={<Target size={21} />}
                title="Career Match"
                value={careerMatchLabel}
              />

              <StatCard
                icon={<CheckCircle2 size={21} />}
                title="Assessment"
                value={assessment ? "Completed" : "Pending"}
              />

              <StatCard
                icon={<TrendingUp size={21} />}
                title="Skills"
                value={`${skills.length}`}
              />

              <StatCard
                icon={<BookOpen size={21} />}
                title="Learning"
                value={`${roadmapProgressValue}%`}
              />
            </section>

            {/* Career Overview */}
            <section className="mt-6 grid gap-6 lg:grid-cols-3">
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="rounded-[26px] border border-[#D9D8C9] bg-white p-5 shadow-sm transition-shadow hover:shadow-lg hover:shadow-[#183A37]/5 sm:p-8 lg:col-span-2"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-[#527B50]">
                      ASSESSMENT CAREER GOAL
                    </p>

                    <h2 className="mt-1 break-words text-2xl font-bold text-[#183A37] sm:text-3xl">
                      {careerTitle}
                    </h2>
                  </div>

                  <span className="w-fit rounded-full border border-[#C8D2B9] bg-[#E4E9D9] px-4 py-2 text-sm font-bold text-[#183A37]">
                    {careerMatchLabel} Match
                  </span>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#647568] sm:text-base">
                  {careerDescription}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                  <InfoBox title="Salary" value={careerSalary} />
                  <InfoBox title="Demand" value={careerDemand} />
                  <InfoBox title="Growth" value={careerGrowth} />
                  <InfoBox
                    title="Level"
                    value={getText(
                      assessment?.skillLevel ?? assessment?.skillLavel,
                      "Not Set",
                    )}
                  />
                </div>

                <div className="mt-7">
                  <h3 className="mb-3 font-bold text-[#183A37]">
                    Required Skills
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {careerSkills.length ? (
                      careerSkills.map((skill, index) => {
                        const name = getSkillName(skill);

                        return (
                          <span
                            key={`${name}-${index}`}
                            className="rounded-lg border border-[#D9D8C9] bg-[#F0EBDD] px-3 py-2 text-sm font-medium text-[#183A37]"
                          >
                            {name}
                          </span>
                        );
                      })
                    ) : (
                      <p className="text-sm text-[#647568]">
                        No required skills available yet.
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/career")}
                  className="mt-7 flex items-center gap-2 rounded-xl bg-[#183A37] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#527B50]"
                >
                  Explore Career <ArrowRight size={17} />
                </button>
              </motion.div>

              {/* Career Score */}
              <div className="rounded-[26px] border border-[#D9D8C9] bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-xl font-bold text-[#183A37]">
                  Career Score
                </h2>

                <p className="mt-1 text-sm text-[#647568]">
                  Your available career match score
                </p>

                <div className="my-8 flex justify-center">
                  <div
                    className="flex h-36 w-36 items-center justify-center rounded-full sm:h-40 sm:w-40"
                    style={{
                      background: `conic-gradient(#527B50 0deg ${
                        (careerMatchValue ?? 0) * 3.6
                      }deg, #E4E9D9 ${
                        (careerMatchValue ?? 0) * 3.6
                      }deg 360deg)`,
                    }}
                  >
                    <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white sm:h-32 sm:w-32">
                      <div className="text-center">
                        <h3 className="text-2xl font-bold text-[#183A37] sm:text-3xl">
                          {careerMatchLabel}
                        </h3>
                        <p className="text-xs text-[#738071]">Match Score</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <span className="inline-flex rounded-full bg-[#E4E9D9] px-3 py-1 text-sm font-semibold text-[#183A37]">
                    {careerStatus}
                  </span>

                  <p className="mt-4 text-sm leading-6 text-[#647568]">
                    A score appears only if the assessment or career-guidance
                    API provides a match value.
                  </p>
                </div>
              </div>
            </section>

            {/* Skill Gap and Career Alignment */}
            <section className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[26px] border border-[#D9D8C9] bg-white p-5 shadow-sm sm:p-8">
                <div className="mb-7 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-[#183A37]">
                      Skill Gap Analysis
                    </h2>
                    <p className="mt-1 text-sm text-[#647568]">
                      Skills that may need improvement
                    </p>
                  </div>

                  <span className="hidden rounded-full bg-[#E4E9D9] px-3 py-1.5 text-xs font-semibold text-[#527B50] sm:block">
                    AI Analysis
                  </span>
                </div>

                <div className="space-y-3">
                  {skillsToImprove.length ? (
                    skillsToImprove.map((item, index) => {
                      const skillName = getSkillName(item);

                      const reason =
                        typeof item === "object" && item !== null
                          ? item.reason || item.description
                          : "";

                      return (
                        <div
                          key={`${skillName}-${index}`}
                          className="flex flex-col gap-2 rounded-xl border border-[#D9D8C9] bg-[#F0EBDD] p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0">
                            <span className="font-medium text-[#34463A]">
                              {skillName}
                            </span>

                            {reason && (
                              <p className="mt-1 text-sm text-[#647568]">
                                {reason}
                              </p>
                            )}
                          </div>

                          <span className="w-fit whitespace-nowrap rounded-full bg-[#F7E3D8] px-3 py-1 text-xs font-semibold text-[#A8573D]">
                            Improve
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-sm text-[#647568]">
                      No skill gaps found.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-[26px] border border-[#D9D8C9] bg-white p-5 shadow-sm sm:p-8">
                <span className="text-sm font-semibold text-[#527B50]">
                  CAREER GOAL
                </span>

                <h2 className="mt-2 break-words text-2xl font-bold text-[#183A37]">
                  {careerTitle}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#647568] sm:text-base">
                  {getText(
                    careerGuidance?.careerGoalAlignment,
                    "This goal is taken from the career goal saved in your assessment.",
                  )}
                </p>

                <div className="mt-6 space-y-3">
                  {nextSteps.length ? (
                    nextSteps.map((item, index) => (
                      <div
                        key={`next-${index}`}
                        className="flex items-center gap-3 rounded-xl border border-[#D9D8C9] bg-[#F0EBDD] p-3.5 transition hover:bg-[#E4E9D9]"
                      >
                        <CircleCheck
                          size={19}
                          className="shrink-0 text-[#527B50]"
                        />

                        <span className="text-sm font-medium text-[#34463A]">
                          {typeof item === "string"
                            ? item
                            : item?.title ||
                              item?.description ||
                              getSkillName(item)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-[#647568]">
                      No next steps available.
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* AI Suggestions */}
            <section className="mt-6 rounded-[26px] border border-[#D9D8C9] bg-white p-5 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-xl font-bold text-[#183A37]">
                    <Sparkles size={21} className="text-[#527B50]" />
                    AI Suggestions
                  </h2>

                  <p className="mt-1 text-sm text-[#647568]">
                    Personalized recommendations for you
                  </p>
                </div>

                <span className="hidden rounded-full bg-[#E4E9D9] px-3 py-1.5 text-xs font-semibold text-[#527B50] sm:block">
                  Personalized
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {suggestions.length ? (
                  suggestions.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 rounded-2xl border border-[#D9D8C9] bg-[#F0EBDD] p-4 transition hover:border-[#91B879] hover:bg-[#E4E9D9]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C8D2B9] bg-[#E4E9D9] text-[#527B50]">
                        {item.icon}
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-semibold text-[#183A37]">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm leading-5 text-[#647568]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-[#647568]">
                    Complete your assessment to receive personalized
                    suggestions.
                  </p>
                )}
              </div>
            </section>

            {/* Learning Resources and Recent Activity */}
            <section className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[26px] border border-[#D9D8C9] bg-white p-5 shadow-sm sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-[#183A37]">
                      Learning Resources
                    </h2>
                    <p className="mt-1 text-sm text-[#647568]">
                      Recommended for your career
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4E9D9] text-[#527B50]">
                    <BookOpen size={20} />
                  </div>
                </div>

                <div className="space-y-3">
                  {roadmapItems.length ? (
                    roadmapItems
                      .slice(0, 3)
                      .map((item, index) => (
                        <Resource
                          key={`${item?.title || "resource"}-${index}`}
                          title={item?.title || "Learning topic"}
                          description={
                            item?.description ||
                            item?.content?.[0] ||
                            "Continue learning this topic to reach your career goal."
                          }
                        />
                      ))
                  ) : (
                    <p className="text-sm text-[#647568]">
                      {roadmapLoading
                        ? "Loading learning resources..."
                        : "No learning resources available yet."}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <p className="text-sm text-[#647568]">
                    Learning progress:{" "}
                    <span className="font-semibold text-[#527B50]">
                      {roadmapProgressValue}%
                    </span>
                  </p>

                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E4E9D9]">
                    <div
                      className="h-full rounded-full bg-[#527B50] transition-all"
                      style={{
                        width: `${roadmapProgressValue}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="rounded-[26px] border border-[#D9D8C9] bg-white p-5 shadow-sm sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-[#183A37]">
                      Recent Activity
                    </h2>
                    <p className="mt-1 text-sm text-[#647568]">
                      Your latest progress
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4E9D9] text-[#527B50]">
                    <Zap size={20} />
                  </div>
                </div>

                <div className="space-y-3">
                  <Activity
                    title="Profile Created"
                    status={user ? "Completed" : "Pending"}
                  />

                  <Activity
                    title="Assessment Completed"
                    status={assessment ? "Completed" : "Pending"}
                  />

                  <Activity
                    title="AI Recommendation Generated"
                    status={recommendedCareer ? "Completed" : "Pending"}
                  />

                  <Activity
                    title="Learning Started"
                    status={
                      roadmapProgressValue > 0
                        ? `${roadmapProgressValue}% Completed`
                        : roadmapItems.length
                          ? "Not Started"
                          : "Pending"
                    }
                  />
                </div>
              </div>
            </section>

            {/* Bottom CTA */}
            <section className="relative mt-6 overflow-hidden rounded-[28px] bg-[#183A37] p-6 text-white shadow-xl shadow-[#183A37]/15 sm:p-10">
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#91B879]/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[#F0EBDD]/10 blur-3xl" />

              <div className="relative z-10 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#91B879]/20 text-[#91B879]">
                  <BrainCircuit size={25} />
                </div>

                <h2 className="text-2xl font-bold sm:text-3xl">
                  Keep Learning, Keep Growing
                </h2>

                <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#F0EBDD]/75 sm:text-base">
                  Improve your skills, complete your assessments and let AI
                  guide you toward the right career path.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/career")}
                  className="mt-6 rounded-xl bg-[#F0EBDD] px-6 py-3 font-semibold text-[#183A37] transition hover:bg-[#91B879]"
                >
                  Explore Career Path
                </button>
              </div>
            </section>

            {/* Footer */}
            <footer className="mt-8 text-center">
              <p className="text-sm text-[#647568]">
                AI Career Guidance System
              </p>

              <p className="mt-1 text-xs text-[#8B9183]">
                Empowering students with AI-powered career guidance.
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value }) => (
  <div className="rounded-2xl border border-[#D9D8C9] bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[#183A37]/5 sm:p-5">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4E9D9] text-[#527B50]">
      {icon}
    </div>

    <p className="mt-4 text-sm text-[#647568]">{title}</p>

    <h2 className="mt-1 break-words text-2xl font-bold text-[#183A37] sm:text-3xl">
      {value}
    </h2>
  </div>
);

const InfoBox = ({ title, value }) => (
  <div className="rounded-xl border border-[#D9D8C9] bg-[#F0EBDD] p-4 transition-all hover:bg-[#E4E9D9]">
    <p className="text-xs text-[#738071]">{title}</p>

    <p className="mt-1 break-words font-bold text-[#183A37]">{value}</p>
  </div>
);

const DarkInfoBox = ({ title, value }) => (
  <div className="rounded-xl border border-[#91B879]/15 bg-[#183A37]/50 p-4">
    <p className="text-xs text-[#F0EBDD]/70">{title}</p>

    <p className="mt-1 break-words font-bold text-[#F0EBDD]">{value}</p>
  </div>
);

const Resource = ({ title, description }) => (
  <div className="rounded-xl border border-[#D9D8C9] bg-[#F0EBDD] p-4 transition-all hover:border-[#91B879] hover:bg-[#E4E9D9]">
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <h3 className="break-words font-semibold text-[#183A37]">{title}</h3>

        <p className="mt-1 break-words text-sm text-[#647568]">{description}</p>
      </div>

      <ArrowRight size={17} className="shrink-0 text-[#527B50]" />
    </div>
  </div>
);

const Activity = ({ title, status }) => {
  const isCompleted = status === "Completed";
  const isProgress = status.includes("% Completed");

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#D9D8C9] bg-[#F0EBDD] p-4 transition-all hover:bg-[#E4E9D9]">
      <div className="flex min-w-0 items-center gap-3">
        <CheckCircle2 size={18} className="shrink-0 text-[#527B50]" />

        <span className="truncate text-sm font-medium text-[#34463A]">
          {title}
        </span>
      </div>

      <span
        className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${
          isCompleted || isProgress
            ? "border-[#C8D2B9] bg-[#E4E9D9] text-[#527B50]"
            : status === "Ready"
              ? "border-[#C8D2B9] bg-[#E1EBDD] text-[#527B50]"
              : "border-[#D9D8C9] bg-white text-[#647568]"
        }`}
      >
        {status}
      </span>
    </div>
  );
};

export default Dashboard;
