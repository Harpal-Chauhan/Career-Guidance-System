import React, { useEffect, useState } from "react";
import Sidebar from "../components/sidebar/Sidebar";

import {
  Compass,
  Target,
  TrendingUp,
  Code2,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Leaf,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  Menu,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { getCareerGuidance } from "../redux/thunk/userThunk";
import { setReduxSelectedCareer } from "../redux/slice/userSlice";

const Career = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCareer, setSelectedCareer] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { careerGuidance, careerGuidanceLoading, careerGuidanceError } =
    useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getCareerGuidance());
  }, [dispatch]);

  useEffect(() => {
    if (careerGuidance?.recommendedCareer) {
      const career = careerGuidance.recommendedCareer;
      setSelectedCareer(career);
      dispatch(setReduxSelectedCareer(career));
    }
  }, [careerGuidance, dispatch]);

  const cardClass =
    "rounded-3xl border border-[#E1E5D9] bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#C5D3BC] hover:shadow-md sm:p-6 lg:p-7";

  const iconBoxClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8EFE2] text-[#355D43]";

  const handleGoToRoadmap = () => {
    if (selectedCareer) {
      dispatch(setReduxSelectedCareer(selectedCareer));
      navigate("/roadmap");
    } else {
      navigate("/assessment");
    }
  };

  const renderPageShell = (content) => (
    <div className="min-h-screen overflow-x-hidden bg-[#F0EBDD] text-[#183A37]">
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

        <h1 className="text-lg font-bold text-[#183A37]">Career Explorer</h1>

        <div className="h-10 w-10" aria-hidden="true" />
      </div>

      <main className="min-h-screen px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:ml-64 lg:px-9 lg:pt-9">
        <div className="mx-auto max-w-6xl">{content}</div>
      </main>
    </div>
  );

  if (careerGuidanceLoading) {
    return renderPageShell(
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="w-full max-w-md rounded-3xl border border-[#E1E5D9] bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EFE2]">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#DCE6D4] border-t-[#355D43]" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#527B50]">
            Career Intelligence
          </p>

          <h2 className="mt-2 text-xl font-bold text-[#183A37] sm:text-2xl">
            Analyzing Your Career Profile
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#758276]">
            AI is preparing career recommendations based on your interests,
            skills, and goals.
          </p>
        </div>
      </div>,
    );
  }

  if (careerGuidanceError || !careerGuidance) {
    return renderPageShell(
      <div className="flex min-h-[70vh] items-center justify-center">
        <section className="w-full max-w-md rounded-3xl border border-[#E1E5D9] bg-white p-7 text-center shadow-sm sm:p-9">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F6E8DF] text-[#B66D4E]">
            <Compass size={30} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-[#183A37] sm:text-2xl">
            Career Guidance Not Available
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#758276]">
            Please complete your assessment before viewing personalized career
            guidance.
          </p>

          <button
            type="button"
            onClick={() => navigate("/assessment")}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#183A37] px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#28534A] sm:w-auto"
          >
            Go to Assessment
            <ArrowRight size={17} />
          </button>
        </section>
      </div>,
    );
  }

  const matchingSkills = careerGuidance?.matchingSkills || [];
  const importantSkills = selectedCareer?.skills || [];

  const combinedSkills = [
    ...new Map(
      [...importantSkills, ...matchingSkills].map((skill) => [
        String(skill).trim().toLowerCase(),
        skill,
      ]),
    ).values(),
  ];

  const isMatchingSkill = (skill) =>
    matchingSkills.some(
      (item) =>
        String(item).trim().toLowerCase() ===
        String(skill).trim().toLowerCase(),
    );

  return renderPageShell(
    <>
      {/* Header */}
      <section className="mb-7 sm:mb-9">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4E0CC] bg-[#E8EFE2] px-3.5 py-2 text-xs font-semibold text-[#355D43] sm:text-sm">
          <Compass size={15} />
          Career Explorer
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#183A37] sm:text-4xl lg:text-5xl">
              Find Your Career Path
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#758276] sm:text-base sm:leading-7">
              Explore your strengths, understand your opportunities, and
              discover a career direction tailored to your goals.
            </p>
          </div>

          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DCE6D4] text-[#355D43] sm:flex">
            <Leaf size={28} />
          </div>
        </div>
      </section>

      {/* Recommended Career Hero */}
      {selectedCareer && (
        <section className="relative overflow-hidden rounded-3xl bg-[#183A37] p-6 text-white shadow-lg shadow-[#183A37]/10 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5 sm:h-64 sm:w-64" />
          <div className="pointer-events-none absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#91B879]/10 blur-2xl" />

          <div className="relative flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#91B879]/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#D5E6C8]">
                <Sparkles size={14} />
                Your Best Career Match
              </div>

              <h2 className="mt-4 break-words text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                {selectedCareer.title}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#E0E8DD]/80 sm:text-base">
                {selectedCareer.description}
              </p>

              <button
                type="button"
                onClick={handleGoToRoadmap}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#91B879] px-5 py-3.5 text-sm font-bold text-[#183A37] transition-all hover:bg-[#A8CA92] sm:w-auto"
              >
                Explore My Roadmap
                <ArrowRight size={17} />
              </button>
            </div>

            {/* Match Score */}
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:flex-col sm:gap-3 sm:border-0 sm:bg-transparent sm:p-0">
              <div
                className="flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-full sm:h-28 sm:w-28"
                style={{
                  background: `conic-gradient(#B8D49D ${Math.min(
                    Math.max(Number(selectedCareer.match) || 0, 0),
                    100,
                  )}%, rgba(255,255,255,0.15) 0%)`,
                }}
              >
                <div className="flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full bg-[#183A37] sm:h-24 sm:w-24">
                  <span className="text-xl font-bold sm:text-2xl">
                    {selectedCareer.match || 0}%
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#D5E6C8] sm:text-xs">
                    Match
                  </span>
                </div>
              </div>

              <div className="sm:text-center">
                <p className="text-sm font-semibold text-white">
                  Career Compatibility
                </p>
                <p className="mt-1 text-xs leading-5 text-[#E0E8DD]/70">
                  Based on your profile
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Career Overview */}
      {selectedCareer && (
        <section className={`${cardClass} mt-5 sm:mt-6`}>
          <div className="mb-6 flex items-center gap-3">
            <div className={iconBoxClass}>
              <BriefcaseBusiness size={21} />
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-bold text-[#183A37] sm:text-xl">
                Career Overview
              </h2>
              <p className="mt-1 text-xs leading-5 text-[#758276] sm:text-sm">
                A snapshot of your recommended career
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {[
              {
                label: "Estimated Salary",
                value: selectedCareer.salary,
                icon: TrendingUp,
              },
              {
                label: "Market Demand",
                value: selectedCareer.demand,
                icon: Target,
              },
              {
                label: "Career Growth",
                value: selectedCareer.growth,
                icon: GraduationCap,
              },
            ].map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-[#E1E5D9] bg-[#FAF9F4] p-4 transition-colors hover:border-[#C5D3BC] sm:p-5"
              >
                <div className="flex items-center gap-2 text-[#527B50]">
                  <Icon size={16} />
                  <p className="text-xs font-medium text-[#758276]">{label}</p>
                </div>

                <p className="mt-3 break-words text-base font-bold text-[#183A37] sm:text-lg">
                  {value || "Not available"}
                </p>
              </div>
            ))}
          </div>

          {/* Combined Important + Matching Skills */}
          <div className="mt-7 border-t border-[#E8EAE2] pt-6">
            <div className="flex items-start gap-3">
              <div className={iconBoxClass}>
                <Code2 size={20} />
              </div>

              <div>
                <h3 className="font-bold text-[#183A37]">
                  Important Skills & Matching Skills
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#758276] sm:text-sm">
                  Green indicates skills that already match your profile.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {combinedSkills.length > 0 ? (
                combinedSkills.map((skill, index) => {
                  const matching = isMatchingSkill(skill);

                  return (
                    <span
                      key={`${String(skill)}-${index}`}
                      className={`inline-flex max-w-full items-center gap-1.5 break-words rounded-xl border px-3 py-2 text-xs font-semibold sm:text-sm ${
                        matching
                          ? "border-[#BFD6B4] bg-[#EAF2E5] text-[#355D43]"
                          : "border-[#E1D5C7] bg-[#F7F0E7] text-[#855A40]"
                      }`}
                    >
                      {matching && (
                        <CheckCircle2 size={14} className="shrink-0" />
                      )}
                      {skill}
                    </span>
                  );
                })
              ) : (
                <p className="text-sm text-[#758276]">No skills found.</p>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#758276]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#527B50]" />
                Matching skills
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C17D58]" />
                Skills to develop
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Skills to Improve */}
      <section className={`${cardClass} mt-5 sm:mt-6`}>
        <div className="flex items-center gap-3">
          <div className={iconBoxClass}>
            <BookOpen size={20} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#183A37] sm:text-xl">
              Skills to Improve
            </h2>
            <p className="mt-1 text-xs leading-5 text-[#758276] sm:text-sm">
              Skills to focus on as you prepare for your target career
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {careerGuidance?.skillsToImprove?.length > 0 ? (
            careerGuidance.skillsToImprove.map((skill, index) => (
              <div
                key={`${skill}-${index}`}
                className="flex items-start gap-3 rounded-2xl border border-[#E1E5D9] bg-[#FAF9F4] p-4"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F6E8DF] text-[#A96547]">
                  <ArrowRight size={15} />
                </div>

                <p className="break-words pt-1 text-sm leading-6 text-[#53665A]">
                  {skill}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#758276]">
              No improvement skills found.
            </p>
          )}
        </div>
      </section>

      {/* Why This Matches You */}
      <section className={`${cardClass} mt-5 sm:mt-6`}>
        <div className="flex items-center gap-3">
          <div className={iconBoxClass}>
            <Lightbulb size={20} />
          </div>

          <h2 className="text-lg font-bold text-[#183A37] sm:text-xl">
            Why This Matches You
          </h2>
        </div>

        <p className="mt-5 whitespace-pre-line text-sm leading-7 text-[#617266] sm:text-base">
          {careerGuidance?.whyItMatches ||
            "AI could not generate a matching explanation."}
        </p>
      </section>

      {/* Career Goal Alignment */}
      <section className={`${cardClass} mt-5 sm:mt-6`}>
        <div className="flex items-center gap-3">
          <div className={iconBoxClass}>
            <Target size={20} />
          </div>

          <h2 className="text-lg font-bold text-[#183A37] sm:text-xl">
            Career Goal Alignment
          </h2>
        </div>

        <p className="mt-5 whitespace-pre-line text-sm leading-7 text-[#617266] sm:text-base">
          {careerGuidance?.careerGoalAlignment ||
            "No career goal alignment information available."}
        </p>
      </section>

      {/* Next Steps */}
      <section className={`${cardClass} mt-5 sm:mt-6`}>
        <div className="flex items-center gap-3">
          <div className={iconBoxClass}>
            <TrendingUp size={20} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#183A37] sm:text-xl">
              Your Next Steps
            </h2>
            <p className="mt-1 text-xs leading-5 text-[#758276] sm:text-sm">
              Start moving toward your career goal one step at a time
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {careerGuidance?.nextSteps?.length > 0 ? (
            careerGuidance.nextSteps.map((step, index) => (
              <div
                key={`${index}-${step}`}
                className="flex items-start gap-3 rounded-2xl border border-[#E1E5D9] bg-[#FAF9F4] p-4 sm:p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#183A37] text-xs font-bold text-[#D5E6C8]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="break-words pt-1 text-sm leading-6 text-[#53665A]">
                  {step}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#758276]">No next steps available.</p>
          )}
        </div>
      </section>

      {/* Roadmap CTA */}
      <section className="relative mt-5 overflow-hidden rounded-3xl bg-[#183A37] p-6 text-white shadow-lg shadow-[#183A37]/10 sm:mt-6 sm:p-8 lg:p-9">
        <div className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full border-[22px] border-white/5" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#B8D49D]">
              <Sparkles size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                Ready to build your career?
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#E0E8DD]/75">
                Turn your career recommendation into a personalized learning
                roadmap with practical steps.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoToRoadmap}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#91B879] px-5 py-3.5 text-sm font-bold text-[#183A37] transition-all hover:bg-[#A8CA92] sm:w-auto"
          >
            View Roadmap
            <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </>,
  );
};

export default Career;
