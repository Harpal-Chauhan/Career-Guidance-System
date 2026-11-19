import React, { useEffect, useState } from "react";
import {
  Map,
  CheckCircle2,
  Circle,
  Clock3,
  BookOpen,
  Target,
  ArrowRight,
  X,
  Sparkles,
  Trophy,
  RotateCcw,
  BarChart3,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import Sidebar from "../components/sidebar/Sidebar";
import {
  completeRoadmapStep,
  getRoadmap,
  generateRoadmapQuiz,
  getCareerGuidance,
} from "../redux/thunk/userThunk";

const Roadmap = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedStep, setSelectedStep] = useState(null);
  const [selectedStepIndex, setSelectedStepIndex] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [checkedQuestions, setCheckedQuestions] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState("");

  const dispatch = useDispatch();

  const {
    roadmap = [],
    roadmapProgress = 0,
    roadmapLoading,
    roadmapError,
    roadmapCareerGoal,
    selectedCareer,
  } = useSelector((state) => state.user);

  useEffect(() => {
    let cancelled = false;

    const loadLatestRoadmap = async () => {
      try {
        const guidance = await dispatch(getCareerGuidance()).unwrap();

        if (cancelled) return;

        const latestCareer =
          guidance?.guidance?.recommendedCareer ??
          guidance?.recommendedCareer ??
          guidance?.guidance?.recommendedCareers?.[0] ??
          guidance?.recommendedCareers?.[0] ??
          null;

        if (!latestCareer?.title) {
          console.error(
            "Latest career recommendation was not found.",
            guidance,
          );
          return;
        }

        await dispatch(getRoadmap(latestCareer.title)).unwrap();
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load the latest roadmap:", error);
        }
      }
    };

    loadLatestRoadmap();

    return () => {
      cancelled = true;
    };
  }, [dispatch]);

  const resetQuiz = () => {
    setQuizAnswers({});
    setCheckedQuestions({});
    setQuizSubmitted(false);
    setQuizQuestions([]);
    setQuizLoading(false);
    setQuizError("");
  };

  const handleStartLearning = async (index) => {
    const step = roadmap[index];

    if (!step) return;

    setSelectedStep(step);
    setSelectedStepIndex(index);
    setQuizAnswers({});
    setCheckedQuestions({});
    setQuizSubmitted(false);
    setQuizQuestions([]);
    setQuizError("");
    setQuizLoading(true);

    try {
      const questions = await dispatch(generateRoadmapQuiz(step)).unwrap();

      if (!Array.isArray(questions) || questions.length !== 5) {
        throw new Error(
          "AI did not return five valid questions. Please try again.",
        );
      }

      setQuizQuestions(questions);
    } catch (error) {
      setQuizError(
        (typeof error === "string" ? error : null) ||
          error?.response?.data?.message ||
          error?.message ||
          "Unable to load the quiz. Please try again.",
      );
    } finally {
      setQuizLoading(false);
    }
  };

  const handleCloseQuiz = () => {
    setSelectedStep(null);
    setSelectedStepIndex(null);
    resetQuiz();
  };

  const handleCompleteStep = async () => {
    if (selectedStepIndex === null) return;

    try {
      await dispatch(
        completeRoadmapStep({
          stepIndex: selectedStepIndex,
          career: selectedCareer?.title || roadmapCareerGoal,
        }),
      ).unwrap();

      handleCloseQuiz();
    } catch (error) {
      console.error("Failed to complete roadmap step:", error);
    }
  };

  const getStatusIcon = (status) => {
    if (status === "completed") {
      return (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#91B879]/40 bg-[#91B879]/20 text-[#527B50]">
          <CheckCircle2 size={23} />
        </div>
      );
    }

    if (status === "current") {
      return (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D7795B]/30 bg-[#D7795B]/15 text-[#B65F43]">
          <BookOpen size={23} />
        </div>
      );
    }

    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#183A37]/10 bg-[#F0EBDD] text-[#183A37]/45">
        <Circle size={22} />
      </div>
    );
  };

  const answeredCount = Object.keys(quizAnswers).length;

  const score = quizQuestions.filter(
    (question, index) => quizAnswers[index] === question.a,
  ).length;

  const progressValue = Math.min(
    100,
    Math.max(0, Number.parseFloat(roadmapProgress) || 0),
  );

  const completedCount = roadmap.filter(
    (item) => item.status === "completed",
  ).length;

  if (roadmapLoading) {
    return (
      <div className="min-h-screen bg-[#F0EBDD] text-[#183A37]">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:ml-64 lg:px-8">
          <div className="w-full max-w-md rounded-3xl border border-[#183A37]/10 bg-white p-7 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#91B879]/20">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#91B879]/30 border-t-[#183A37]" />
            </div>

            <h2 className="mt-5 text-lg font-bold text-[#183A37] sm:text-xl">
              Creating Your Learning Roadmap
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#183A37]/65">
              AI is preparing your personalized learning path...
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0EBDD] text-[#183A37]">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-[#102A28]/55 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="min-h-screen lg:ml-64">
        {/* Mobile Header — matching Skills page */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#183A37]/10 bg-[#F0EBDD]/95 px-4 py-4 backdrop-blur-md sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#183A37] shadow-sm transition-colors hover:bg-[#91B879]/20"
          >
            <BarChart3 size={22} />
          </button>

          <h1 className="text-lg font-bold text-[#183A37]">Roadmap</h1>

          <div className="h-10 w-10" />
        </div>

        <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
          {/* Page Header */}
          <header className="mb-7 sm:mb-9">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#91B879]/40 bg-[#91B879]/20 px-3 py-1.5 text-xs font-semibold text-[#183A37] sm:text-sm">
              <Sparkles size={15} />
              AI-Powered Insights
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#183A37] sm:text-3xl lg:text-4xl">
              Your Learning Roadmap
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#183A37]/65 sm:text-base">
              Follow your personalized learning path, build practical skills and
              move closer to your career goal.
            </p>
          </header>

          {/* Error */}
          {roadmapError && (
            <div className="mb-5 rounded-2xl border border-[#D7795B]/30 bg-white p-4 sm:mb-6 sm:p-5">
              <p className="text-sm leading-relaxed text-[#B65F43]">
                {roadmapError}
              </p>
            </div>
          )}

          {/* Empty Roadmap */}
          {!roadmapError && roadmap.length === 0 && (
            <div className="rounded-2xl border border-[#183A37]/10 bg-white p-7 text-center shadow-sm sm:rounded-3xl sm:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#91B879]/20 text-[#183A37]">
                <Map size={25} />
              </div>

              <h2 className="mt-4 text-lg font-bold text-[#183A37] sm:text-xl">
                No Roadmap Available
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#183A37]/65">
                Complete your assessment to generate your personalized learning
                roadmap.
              </p>
            </div>
          )}

          {/* Roadmap Content */}
          {!roadmapError && roadmap.length > 0 && (
            <>
              {/* Career Goal — Skills page recommended-focus card style */}
              <section className="relative mb-5 overflow-hidden rounded-2xl bg-[#183A37] p-5 shadow-sm sm:mb-6 sm:rounded-3xl sm:p-7 lg:p-8">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#91B879]/10 sm:h-48 sm:w-48" />
                <div className="pointer-events-none absolute -bottom-16 right-24 h-36 w-36 rounded-full bg-[#D7795B]/10" />

                <div className="relative flex items-start gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/20 text-[#91B879] sm:h-12 sm:w-12">
                    <Target size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#91B879]">
                      Career Goal
                    </p>

                    <h2 className="mt-1 break-words text-xl font-bold text-[#F0EBDD] sm:text-2xl lg:text-3xl">
                      {roadmapCareerGoal || "Your Career Goal"}
                    </h2>

                    <p className="mt-2 break-words text-sm leading-relaxed text-[#F0EBDD]/75 sm:text-base">
                      Complete each learning step to move forward on your
                      personalized career path.
                    </p>
                  </div>
                </div>

                <div className="relative mt-6 sm:mt-7">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#F0EBDD]/80">
                      Overall Progress
                    </span>

                    <span className="rounded-lg bg-white/10 px-3 py-1 text-sm font-bold text-[#91B879]">
                      {progressValue}%
                    </span>
                  </div>

                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-[#91B879] transition-all duration-700"
                      style={{ width: `${progressValue}%` }}
                    />
                  </div>
                </div>
              </section>

              {/* Summary Cards — matching Skills stats cards */}
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                <div className="rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#183A37]/60">
                        Total Steps
                      </p>
                      <h2 className="mt-2 text-3xl font-bold text-[#183A37] sm:text-4xl">
                        {roadmap.length}
                      </h2>
                      <p className="mt-1 text-xs text-[#183A37]/50">
                        In your learning path
                      </p>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#91B879]/20 text-[#183A37] sm:h-14 sm:w-14">
                      <BookOpen size={25} />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#183A37]/60">
                        Completed Steps
                      </p>
                      <h2 className="mt-2 text-3xl font-bold text-[#183A37] sm:text-4xl">
                        {completedCount}
                      </h2>
                      <p className="mt-1 text-xs text-[#527B50]">
                        {roadmap.length
                          ? `${Math.round((completedCount / roadmap.length) * 100)}% of your roadmap`
                          : "No steps yet"}
                      </p>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#91B879]/25 text-[#527B50] sm:h-14 sm:w-14">
                      <CheckCircle2 size={25} />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:col-span-2 sm:rounded-3xl sm:p-6 xl:col-span-1">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#183A37]/60">
                        Remaining Steps
                      </p>
                      <h2 className="mt-2 text-3xl font-bold text-[#183A37] sm:text-4xl">
                        {Math.max(0, roadmap.length - completedCount)}
                      </h2>
                      <p className="mt-1 text-xs text-[#B65F43]">
                        Keep making progress
                      </p>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D7795B]/15 text-[#B65F43] sm:h-14 sm:w-14">
                      <Target size={25} />
                    </div>
                  </div>
                </div>
              </section>

              {/* Learning Path */}
              <section className="mt-5 rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm sm:mt-6 sm:rounded-3xl sm:p-7 lg:p-8">
                <div className="mb-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/20 text-[#183A37]">
                      <Map size={21} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-lg font-bold text-[#183A37] sm:text-xl">
                        Learning Path
                      </h2>

                      <p className="mt-1 text-xs leading-relaxed text-[#183A37]/60 sm:text-sm">
                        Work through each step to build the skills needed for
                        your career.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute bottom-5 left-5 top-5 w-px bg-[#183A37]/15 sm:left-[23px]" />

                  <div className="space-y-4 sm:space-y-5">
                    {roadmap.map((item, index) => (
                      <div
                        key={`${item.title}-${index}`}
                        className="relative flex min-w-0 gap-3 sm:gap-4"
                      >
                        <div className="relative z-10 shrink-0 bg-white">
                          {getStatusIcon(item.status)}
                        </div>

                        <div
                          className={`min-w-0 flex-1 rounded-2xl border p-4 transition-all duration-300 hover:shadow-sm sm:p-5 ${
                            item.status === "current"
                              ? "border-[#D7795B]/35 bg-[#D7795B]/5 hover:border-[#D7795B]/60"
                              : item.status === "completed"
                                ? "border-[#91B879]/40 bg-[#91B879]/10 hover:border-[#91B879]/70"
                                : "border-[#183A37]/10 bg-[#F0EBDD]/35 hover:border-[#91B879]/60"
                          }`}
                        >
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div className="min-w-0 flex-1">
                              <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#183A37]/55">
                                Step {index + 1}
                              </p>

                              <h3 className="break-words text-sm font-bold text-[#183A37] sm:text-base">
                                {item.title}
                              </h3>

                              <p className="mt-2 break-words text-xs leading-relaxed text-[#183A37]/65 sm:text-sm">
                                {item.description}
                              </p>
                            </div>

                            <span
                              className={`w-fit shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                                item.status === "completed"
                                  ? "bg-[#91B879]/25 text-[#527B50]"
                                  : item.status === "current"
                                    ? "bg-[#D7795B]/15 text-[#B65F43]"
                                    : "bg-[#183A37]/5 text-[#183A37]/60"
                              }`}
                            >
                              {item.status === "completed"
                                ? "Completed"
                                : item.status === "current"
                                  ? "In Progress"
                                  : "Upcoming"}
                            </span>
                          </div>

                          <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white/80 px-2.5 py-1.5 text-xs text-[#183A37]/65">
                            <Clock3 size={14} />
                            {item.duration || "Duration not specified"}
                          </div>

                          {Array.isArray(item.content) &&
                            item.content.length > 0 && (
                              <div className="mt-4 rounded-xl border border-[#183A37]/10 bg-white/80 p-3 sm:p-4">
                                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#183A37]/65">
                                  What You'll Learn
                                </p>

                                <ul className="space-y-2">
                                  {item.content.map((content, contentIndex) => (
                                    <li
                                      key={`${index}-content-${contentIndex}`}
                                      className="flex items-start gap-2 text-xs leading-relaxed text-[#183A37]/75 sm:text-sm"
                                    >
                                      <CheckCircle2
                                        size={15}
                                        className="mt-0.5 shrink-0 text-[#527B50]"
                                      />
                                      <span className="min-w-0 break-words">
                                        {content}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          {item.status === "current" && (
                            <button
                              type="button"
                              onClick={() => handleStartLearning(index)}
                              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#183A37] px-4 py-3 text-sm font-semibold text-[#F0EBDD] transition hover:bg-[#28534D] focus:outline-none focus:ring-2 focus:ring-[#91B879] focus:ring-offset-2 sm:w-auto"
                            >
                              <BookOpen size={16} />
                              Start Learning
                              <ArrowRight size={15} />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Recommended Focus */}
              <section className="relative mt-5 overflow-hidden rounded-2xl bg-[#183A37] p-5 shadow-sm sm:mt-6 sm:rounded-3xl sm:p-7 lg:p-8">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#91B879]/10 sm:h-48 sm:w-48" />
                <div className="pointer-events-none absolute -bottom-16 right-24 h-36 w-36 rounded-full bg-[#D7795B]/10" />

                <div className="relative flex items-start gap-3 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/20 text-[#91B879] sm:h-12 sm:w-12">
                    <Sparkles size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg font-bold text-[#F0EBDD] sm:text-xl">
                      Your Next Step
                    </h2>

                    <p className="mt-2 break-words text-sm leading-relaxed text-[#F0EBDD]/75 sm:text-base">
                      {completedCount === roadmap.length
                        ? "Congratulations! You have completed all the steps in your current learning roadmap."
                        : "Focus on your current learning step, practice what you learn, and complete the quiz to continue your journey."}
                    </p>
                  </div>
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      {/* Quiz Modal */}
      {selectedStep && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A28]/65 p-2 backdrop-blur-sm sm:p-4"
          onClick={handleCloseQuiz}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="roadmap-quiz-title"
            className="max-h-[95dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-[#183A37]/10 bg-[#F0EBDD] p-4 shadow-2xl sm:max-h-[92vh] sm:rounded-3xl sm:p-6 lg:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#183A37]/10 pb-4 sm:pb-5">
              <div className="min-w-0 flex-1">
                <p className="inline-flex items-center gap-1.5 rounded-full border border-[#91B879]/40 bg-[#91B879]/20 px-3 py-1.5 text-xs font-semibold text-[#183A37]">
                  <Sparkles size={13} />
                  Roadmap Quiz · 5 MCQs
                </p>

                <h2
                  id="roadmap-quiz-title"
                  className="mt-3 break-words text-lg font-bold text-[#183A37] sm:text-2xl"
                >
                  {selectedStep.title}
                </h2>

                <p className="mt-2 break-words text-sm leading-relaxed text-[#183A37]/65">
                  {selectedStep.description}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close quiz"
                onClick={handleCloseQuiz}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#183A37]/10 bg-white text-[#183A37] transition hover:bg-[#91B879]/20"
              >
                <X size={18} />
              </button>
            </div>

            {/* Quiz Loading */}
            {quizLoading ? (
              <div className="py-12 text-center sm:py-16">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#91B879]/30 border-t-[#183A37]" />

                <h3 className="mt-4 text-lg font-bold text-[#183A37]">
                  Generating Your Quiz
                </h3>

                <p className="mt-2 text-sm text-[#183A37]/65">
                  AI is creating 5 questions for this learning step.
                </p>
              </div>
            ) : quizError ? (
              <div className="mt-5 rounded-2xl border border-[#D7795B]/30 bg-white p-5 text-center sm:mt-6 sm:p-7">
                <p className="font-semibold text-[#B65F43]">
                  Quiz could not be loaded
                </p>

                <p className="mt-2 break-words text-sm leading-relaxed text-[#183A37]/65">
                  {quizError}
                </p>

                <button
                  type="button"
                  onClick={() => handleStartLearning(selectedStepIndex)}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#183A37] px-5 py-2.5 text-sm font-semibold text-[#F0EBDD] transition hover:bg-[#28534D]"
                >
                  <RotateCcw size={15} />
                  Try Again
                </button>
              </div>
            ) : !quizSubmitted ? (
              <>
                <div className="mt-5 rounded-2xl border border-[#183A37]/10 bg-white p-4 sm:mt-6 sm:p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/20 text-[#527B50]">
                      <BookOpen size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-[#183A37] sm:text-base">
                        Test Your Knowledge
                      </h3>

                      <p className="mt-1 text-xs leading-relaxed text-[#183A37]/65 sm:text-sm">
                        Answer all 5 questions. Checking answers is optional;
                        you can submit once all 5 choices are selected.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#183A37]/65">
                      Questions answered
                    </span>

                    <span className="text-xs font-bold text-[#183A37]">
                      {answeredCount}/5
                    </span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#183A37]/10">
                    <div
                      className="h-full rounded-full bg-[#527B50] transition-all duration-300"
                      style={{ width: `${(answeredCount / 5) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-4 sm:mt-6">
                  {quizQuestions.map((question, qIndex) => (
                    <section
                      key={`${selectedStep.title}-${qIndex}`}
                      className="min-w-0 rounded-2xl border border-[#183A37]/10 bg-white p-4 shadow-sm sm:p-5"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/20 text-xs font-bold text-[#183A37]">
                          {qIndex + 1}
                        </span>

                        <h3 className="min-w-0 break-words pt-1 text-sm font-semibold leading-relaxed text-[#183A37] sm:text-base">
                          {question.q}
                        </h3>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {question.o.map((option, optionIndex) => (
                          <label
                            key={`${qIndex}-${optionIndex}`}
                            className={`flex min-w-0 items-start gap-2.5 rounded-xl border p-3 text-sm transition-colors ${
                              quizAnswers[qIndex] === optionIndex
                                ? "border-[#527B50] bg-[#91B879]/15"
                                : "border-[#183A37]/10 bg-white hover:border-[#91B879]"
                            } ${
                              checkedQuestions[qIndex]
                                ? "cursor-default"
                                : "cursor-pointer"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`question-${qIndex}`}
                              className="mt-1 shrink-0 accent-[#183A37]"
                              checked={quizAnswers[qIndex] === optionIndex}
                              disabled={!!checkedQuestions[qIndex]}
                              onChange={() =>
                                setQuizAnswers((previous) => ({
                                  ...previous,
                                  [qIndex]: optionIndex,
                                }))
                              }
                            />

                            <span className="min-w-0 break-words text-[#183A37]">
                              {option}
                            </span>
                          </label>
                        ))}
                      </div>

                      {!checkedQuestions[qIndex] ? (
                        <button
                          type="button"
                          disabled={quizAnswers[qIndex] === undefined}
                          onClick={() =>
                            setCheckedQuestions((previous) => ({
                              ...previous,
                              [qIndex]: true,
                            }))
                          }
                          className="mt-3 rounded-xl border border-[#183A37]/10 bg-[#F0EBDD] px-4 py-2.5 text-sm font-semibold text-[#183A37] transition hover:bg-[#91B879]/20 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          Check Answer
                        </button>
                      ) : (
                        <div
                          className={`mt-3 rounded-xl border p-3 text-sm ${
                            quizAnswers[qIndex] === question.a
                              ? "border-[#91B879]/40 bg-[#91B879]/15 text-[#355D36]"
                              : "border-[#D7795B]/30 bg-[#D7795B]/10 text-[#91462F]"
                          }`}
                        >
                          <p className="font-semibold">
                            {quizAnswers[qIndex] === question.a
                              ? "Correct answer!"
                              : `Correct answer: ${question.o[question.a]}`}
                          </p>

                          {question.e && (
                            <p className="mt-1 break-words leading-relaxed">
                              {question.e}
                            </p>
                          )}
                        </div>
                      )}
                    </section>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={quizQuestions.length !== 5 || answeredCount !== 5}
                  onClick={() => setQuizSubmitted(true)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#527B50] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#416740] disabled:cursor-not-allowed disabled:opacity-40 sm:mt-6"
                >
                  Submit Quiz & View Score
                  <ArrowRight size={16} />
                </button>

                <p className="mt-2 text-center text-xs leading-relaxed text-[#183A37]/55">
                  Select all 5 answers to submit. You do not need to check every
                  answer first.
                </p>
              </>
            ) : (
              /* Quiz Result */
              <div className="mt-6 text-center">
                <div className="mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-[#91B879] bg-white shadow-sm">
                  <Trophy size={19} className="mb-1 text-[#527B50]" />

                  <span className="text-2xl font-bold text-[#183A37]">
                    {score}/5
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#183A37] sm:text-2xl">
                  {score >= 4 ? "Great Work!" : "Keep Practicing!"}
                </h3>

                <p className="mt-2 text-sm text-[#183A37]/65 sm:text-base">
                  You scored {score} out of 5 ({score * 20}%).
                </p>

                <div className="mt-5 space-y-3 text-left">
                  {quizQuestions.map((question, index) => (
                    <div
                      key={`${question.q}-${index}`}
                      className="min-w-0 rounded-2xl border border-[#183A37]/10 bg-white p-4 sm:p-5"
                    >
                      <p className="break-words text-sm font-semibold leading-relaxed text-[#183A37]">
                        {index + 1}. {question.q}
                      </p>

                      <p
                        className={`mt-2 break-words text-sm leading-relaxed ${
                          quizAnswers[index] === question.a
                            ? "text-[#527B50]"
                            : "text-[#B65F43]"
                        }`}
                      >
                        {quizAnswers[index] === question.a
                          ? "Your answer is correct"
                          : `Your answer: ${question.o[quizAnswers[index]]}`}
                        {" · Correct: "}
                        {question.o[question.a]}
                      </p>

                      {question.e && (
                        <p className="mt-2 break-words text-xs leading-relaxed text-[#183A37]/60">
                          {question.e}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col justify-end gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleStartLearning(selectedStepIndex)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#183A37]/15 bg-white px-5 py-3 text-sm font-semibold text-[#183A37] transition hover:bg-[#91B879]/20 sm:w-auto"
                  >
                    <RotateCcw size={15} />
                    Try Again
                  </button>

                  <button
                    type="button"
                    onClick={handleCompleteStep}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#183A37] px-5 py-3 text-sm font-semibold text-[#F0EBDD] transition hover:bg-[#28534D] sm:w-auto"
                  >
                    Complete Step & Continue
                    <ArrowRight size={16} />
                  </button>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#183A37]/55">
                  Quiz scores are shown for this session and are not saved
                  permanently by this component.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Roadmap;
