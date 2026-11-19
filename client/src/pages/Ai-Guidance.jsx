import React, { useEffect, useState } from "react";
import {
  BrainCircuit,
  Sparkles,
  Target,
  Lightbulb,
  BookOpen,
  Send,
  Menu,
} from "lucide-react";
import Sidebar from "../components/sidebar/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { askCareerAI, getCareerGuidance } from "../redux/thunk/userThunk";

const AiGuidance = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [question, setQuestion] = useState("");

  const dispatch = useDispatch();

  const { askAILoading, askAIError, askAIAnswer, assessment, careerGuidance } =
    useSelector((state) => state.user);

  useEffect(() => {
    if (!careerGuidance) {
      dispatch(getCareerGuidance());
    }
  }, [dispatch, careerGuidance]);

  const guidance =
    careerGuidance?.guidance || careerGuidance || assessment?.aiGuidance || {};

  const recommendedCareer =
    guidance?.recommendedCareer || guidance?.recommendedCareers?.[0] || null;

  const careerTitle =
    recommendedCareer?.title || assessment?.careerGoal || "your career goal";

  const careerDescription =
    recommendedCareer?.description ||
    "Explore the career path that best matches your skills, interests and goals.";

  const skills = [
    ...(assessment?.skills || []),
    ...(assessment?.otherSkill
      ? assessment.otherSkill.split(",").map((skill) => skill.trim())
      : []),
  ].filter(Boolean);

  const handleAskAI = async (event) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || askAILoading) return;

    try {
      await dispatch(askCareerAI(trimmedQuestion)).unwrap();
      setQuestion("");
    } catch {
      // Existing Redux error state displays the error.
    }
  };

  const recommendations = [
    {
      icon: Target,
      title: `Focus on ${careerTitle}`,
      description: careerDescription,
    },
    {
      icon: BookOpen,
      title: "Build Practical Projects",
      description: skills.length
        ? `Use your current skills (${skills.join(", ")}) to build projects related to ${careerTitle}.`
        : `Build practical projects related to ${careerTitle} to gain experience.`,
    },
    {
      icon: Lightbulb,
      title: "Improve Your Skills",
      description: assessment?.skillLevel
        ? `Your current level is ${assessment.skillLevel}. Follow a learning plan that helps you progress toward ${careerTitle}.`
        : `Identify the skills required for ${careerTitle} and create a consistent learning plan.`,
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0EBDD] text-[rgb(24,58,55)]">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#102B27]/55 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Mobile and Tablet Header */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#183A37]/10 bg-[#F0EBDD]/95 px-4 py-4 backdrop-blur-md sm:px-6 lg:hidden">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar"
          aria-controls="app-sidebar"
          aria-expanded={sidebarOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#183A37] shadow-sm transition-colors hover:bg-[#91B879]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91B879]"
        >
          <Menu size={23} />
        </button>

        <h1 className="text-lg font-bold text-[#183A37]">AI Guidance</h1>

        <div className="h-10 w-10" aria-hidden="true" />
      </div>

      <main className="min-h-screen px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:ml-64 lg:px-9 lg:pt-9">
        <div className="mx-auto max-w-6xl">
          {/* Page header */}
          <header className="mb-7 sm:mb-9">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#91B879]/40 bg-[#91B879]/20 px-3.5 py-2 text-xs font-semibold text-[#183A37]">
              <BrainCircuit size={16} />
              AI CAREER ASSISTANT
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              AI Guidance
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#183A37]/65 sm:text-base">
              Get career suggestions based on your assessment, skills and goals.
            </p>
          </header>

          {/* Career insight */}
          <section className="relative mb-5 overflow-hidden rounded-3xl bg-[#183A37] p-5 text-white shadow-lg shadow-[#183A37]/10 sm:mb-7 sm:p-7 lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#91B879]/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 right-1/3 h-44 w-44 rounded-full bg-[#D7795B]/10 blur-2xl"
            />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#91B879]/20 bg-[#91B879]/15 text-[#C5DDB5] sm:h-14 sm:w-14">
                <Sparkles size={27} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C5DDB5] sm:text-sm">
                  AI Career Insight
                </p>

                <h2 className="mt-2 break-words text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                  {recommendedCareer?.title
                    ? `Explore ${recommendedCareer.title}`
                    : "Your Career Journey"}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
                  {recommendedCareer?.description ||
                    "Complete your assessment and get personalized career guidance based on your interests, skills and goals."}
                </p>

                {assessment?.careerGoal && (
                  <div className="mt-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-[#C5DDB5] sm:text-sm">
                    <Target size={15} />
                    <span className="font-semibold">Career goal:</span>
                    <span className="break-words">
                      {assessment.careerGoal === "Other"
                        ? assessment.otherGoal || "Other"
                        : assessment.careerGoal}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Recommendations */}
          <section className="rounded-3xl border border-[#183A37]/10 bg-white/90 p-5 shadow-sm sm:p-7 lg:p-8">
            <div className="mb-6">
              <h2 className="text-lg font-bold sm:text-xl">
                AI Recommendations
              </h2>
              <p className="mt-1 text-sm leading-6 text-[#183A37]/60">
                Suggestions based on your current assessment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              {recommendations.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="group rounded-2xl border border-[#183A37]/10 bg-[#F0EBDD]/35 p-4 transition duration-200 hover:-translate-y-1 hover:border-[#91B879] hover:bg-[#91B879]/10 sm:p-5"
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#183A37] text-[#C5DDB5] transition group-hover:bg-[#527B50]">
                        <Icon size={21} />
                      </div>

                      <span className="text-xs font-bold tracking-wider text-[#527B50]/70">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="break-words text-base font-bold text-[#183A37]">
                      {item.title}
                    </h3>

                    <p className="mt-2 break-words text-sm leading-6 text-[#183A37]/65">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Ask AI */}
          <section className="mt-5 rounded-3xl border border-[#183A37]/10 bg-white/90 p-5 shadow-sm sm:mt-7 sm:p-7 lg:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#183A37] text-[#C5DDB5]">
                <BrainCircuit size={21} />
              </div>

              <div className="min-w-0">
                <h2 className="text-lg font-bold">Ask AI</h2>
                <p className="mt-1 text-sm leading-5 text-[#183A37]/60">
                  Have a question about your career? Let's explore it.
                </p>
              </div>
            </div>

            <form onSubmit={handleAskAI}>
              <label
                htmlFor="career-question"
                className="mb-2 block text-sm font-semibold text-[#183A37]"
              >
                Your Question
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="career-question"
                  type="text"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="e.g. What should I learn to become a developer?"
                  aria-label="Ask a career question"
                  maxLength={1000}
                  className="min-w-0 flex-1 rounded-xl border border-[#183A37]/15 bg-[#F0EBDD]/40 px-4 py-3.5 text-sm text-[#183A37] outline-none transition placeholder:text-[#183A37]/45 focus:border-[#527B50] focus:bg-white focus:ring-2 focus:ring-[#91B879]/30"
                />

                <button
                  type="submit"
                  disabled={askAILoading || !question.trim()}
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#183A37] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#244D47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {askAILoading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Thinking...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Ask AI
                    </>
                  )}
                </button>
              </div>
            </form>

            {askAILoading && (
              <div
                role="status"
                className="mt-4 rounded-xl border border-[#91B879]/40 bg-[#91B879]/15 p-4 text-sm text-[#183A37]"
              >
                AI is thinking about your career question...
              </div>
            )}

            {askAIError && (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {typeof askAIError === "string"
                  ? askAIError
                  : askAIError.message ||
                    "Unable to get an AI response. Please try again."}
              </div>
            )}

            {askAIAnswer && !askAILoading && (
              <div className="mt-5 rounded-2xl border border-[#91B879]/40 bg-[#91B879]/10 p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles size={18} className="text-[#527B50]" />
                  <h3 className="font-bold text-[#183A37]">AI Answer</h3>
                </div>

                <p className="whitespace-pre-line break-words text-sm leading-7 text-[#183A37]/80">
                  {askAIAnswer}
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default AiGuidance;
