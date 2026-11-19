import React, { useEffect, useState } from "react";
import { BarChart3, Code2, TrendingUp, Target, Sparkles } from "lucide-react";

import Sidebar from "../components/sidebar/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { getAssessment, getSkillGap } from "../redux/thunk/userThunk";

const Skills = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const dispatch = useDispatch();

  const { assessment, skillGapAnalysis, skillGapError, skillGapLoading } =
    useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getAssessment());
    dispatch(getSkillGap());
  }, [dispatch]);

  const skills = skillGapAnalysis?.skillAnalysis || [];

  const strongestSkill = skills.length
    ? skills.reduce((strongest, skill) =>
        skill.progress > strongest.progress ? skill : strongest,
      )
    : null;

  const skillsToImprove = skillGapAnalysis?.skillsToImprove || [];

  if (skillGapLoading) {
    return (
      <div className="min-h-screen bg-[#F0EBDD] text-[#183A37]">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:ml-64 lg:px-8">
          <div className="w-full max-w-md rounded-3xl border border-[#183A37]/10 bg-white p-7 text-center shadow-sm sm:p-10">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#91B879]/30 border-t-[#183A37]" />

            <h2 className="mt-5 text-lg font-bold text-[#183A37] sm:text-xl">
              Analyzing Your Skills
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#183A37]/65">
              AI is analyzing your skills and preparing your personalized skill
              gap analysis...
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0EBDD] text-[#183A37]">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <main className="min-h-screen lg:ml-64">
        {/* Mobile Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#183A37]/10 bg-[#F0EBDD]/95 px-4 py-4 backdrop-blur-md sm:px-6 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#183A37] shadow-sm transition-colors hover:bg-[#91B879]/20"
          >
            <BarChart3 size={22} />
          </button>

          <h1 className="text-lg font-bold text-[#183A37]">Skills</h1>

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
              Skills Analysis
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#183A37]/65 sm:text-base">
              Track your current skills and identify areas for improvement.
            </p>
          </header>

          {/* Error */}
          {skillGapError && !skillGapLoading && (
            <div className="mb-5 rounded-2xl border border-[#D7795B]/30 bg-white p-4 sm:mb-6">
              <p className="text-sm leading-relaxed text-[#B65F43]">
                {skillGapError}
              </p>
            </div>
          )}

          {/* Stats Cards */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {/* Total Skills */}
            <div className="rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#183A37]/60">
                    Total Skills
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-[#183A37] sm:text-4xl">
                    {skills.length}
                  </h2>

                  <p className="mt-1 text-xs text-[#183A37]/50">
                    Skills in your analysis
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#91B879]/20 text-[#183A37] sm:h-14 sm:w-14">
                  <Code2 size={25} />
                </div>
              </div>
            </div>

            {/* Strongest Skill */}
            <div className="rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-[#183A37]/60">
                    Strongest Skill
                  </p>

                  <h2 className="mt-2 break-words text-xl font-bold text-[#183A37] sm:text-2xl">
                    {strongestSkill?.skill || "No Data"}
                  </h2>

                  <p className="mt-1 text-xs text-[#527B50]">
                    {strongestSkill?.progress || 0}% progress
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#91B879]/25 text-[#527B50] sm:h-14 sm:w-14">
                  <TrendingUp size={25} />
                </div>
              </div>
            </div>

            {/* Skills To Improve */}
            <div className="rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:col-span-2 sm:rounded-3xl sm:p-6 xl:col-span-1">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#183A37]/60">
                    Skills to Improve
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-[#183A37] sm:text-4xl">
                    {skillsToImprove.length}
                  </h2>

                  <p className="mt-1 text-xs text-[#B65F43]">
                    Recommended focus areas
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D7795B]/15 text-[#B65F43] sm:h-14 sm:w-14">
                  <Target size={25} />
                </div>
              </div>
            </div>
          </section>

          {/* Current Skills */}
          <section className="mt-5 rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm sm:mt-6 sm:rounded-3xl sm:p-7 lg:p-8">
            <div className="mb-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/20 text-[#183A37]">
                  <BarChart3 size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#183A37] sm:text-xl">
                    Current Skills
                  </h2>

                  <p className="mt-1 text-xs leading-relaxed text-[#183A37]/60 sm:text-sm">
                    Your current skill level based on the AI assessment.
                  </p>
                </div>
              </div>
            </div>

            {skills.length > 0 ? (
              <div className="space-y-4 sm:space-y-5">
                {skills.map((skill, index) => (
                  <div
                    key={`${skill.skill}-${index}`}
                    className="rounded-2xl border border-[#183A37]/10 bg-[#F0EBDD]/35 p-4 transition-colors hover:border-[#91B879]/60 sm:p-5"
                  >
                    <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <h3 className="break-words text-sm font-bold text-[#183A37] sm:text-base">
                          {skill.skill}
                        </h3>

                        <p className="mt-1 text-xs text-[#183A37]/60 sm:text-sm">
                          Current Level: {skill.currentLevel}
                        </p>
                      </div>

                      <span className="w-fit rounded-lg bg-[#91B879]/20 px-2.5 py-1 text-sm font-bold text-[#527B50]">
                        {skill.progress}%
                      </span>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#183A37]/10">
                      <div
                        className="h-full rounded-full bg-[#527B50] transition-all duration-700"
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-[#183A37]/60">
                        Status: {skill.status}
                      </p>

                      {strongestSkill?.skill === skill.skill && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#91B879]/20 px-2.5 py-1 text-xs font-semibold text-[#527B50]">
                          <TrendingUp size={13} />
                          Strongest Skill
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#183A37]/20 bg-[#F0EBDD]/40 px-4 py-8 text-center">
                <Code2 size={28} className="mx-auto text-[#183A37]/40" />

                <p className="mt-3 text-sm text-[#183A37]/65">
                  No skill analysis available yet.
                </p>
              </div>
            )}
          </section>

          {/* Skills To Improve */}
          <section className="mt-5 rounded-2xl border border-[#183A37]/10 bg-white p-5 shadow-sm sm:mt-6 sm:rounded-3xl sm:p-7 lg:p-8">
            <div className="mb-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D7795B]/15 text-[#B65F43]">
                  <Target size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#183A37] sm:text-xl">
                    Skills to Improve
                  </h2>

                  <p className="mt-1 text-xs leading-relaxed text-[#183A37]/60 sm:text-sm">
                    AI-recommended skills that need more attention.
                  </p>
                </div>
              </div>
            </div>

            {skillsToImprove.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {skillsToImprove.map((item, index) => (
                  <div
                    key={`${item.skill}-${index}`}
                    className="rounded-2xl border border-[#183A37]/10 bg-[#F0EBDD]/35 p-4 transition-all duration-300 hover:border-[#D7795B]/40 hover:shadow-sm sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D7795B]/15 text-[#B65F43]">
                        <Target size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="break-words text-sm font-bold text-[#183A37] sm:text-base">
                          {item.skill}
                        </h3>

                        <p className="mt-2 break-words text-xs leading-relaxed text-[#183A37]/65 sm:text-sm">
                          {item.reason}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#91B879]/60 bg-[#91B879]/10 px-4 py-8 text-center">
                <TrendingUp size={28} className="mx-auto text-[#527B50]" />

                <p className="mt-3 text-sm font-medium text-[#183A37]">
                  No improvement suggestions available yet.
                </p>
              </div>
            )}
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
                  Recommended Focus
                </h2>

                <p className="mt-2 break-words text-sm leading-relaxed text-[#F0EBDD]/75 sm:text-base">
                  {skillGapAnalysis?.recommendedFocus ||
                    "Complete your skill assessment to get AI recommendations."}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Skills;
