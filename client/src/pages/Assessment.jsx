import React, { useEffect, useState } from "react";
import {
  Target,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Leaf,
  PencilLine,
  ChevronRight,
  BarChart3,
} from "lucide-react";
import { useDispatch } from "react-redux";
import Sidebar from "../components/sidebar/Sidebar";
import { createAssessment, getAssessment } from "../redux/thunk/userThunk";

const Assessment = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const dispatch = useDispatch();

  const [assessmentData, setAssessmentData] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    careerInterest: "",
    otherCareer: "",
    skillLevel: "",
    skills: [],
    otherSkill: "",
    careerGoal: "",
    otherGoal: "",
  });

  const skillsList = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "MongoDB",
    "Python",
    "AI / ML",
    "Other",
  ];

  useEffect(() => {
    const fetchAssessment = async () => {
      try {
        const result = await dispatch(getAssessment()).unwrap();

        if (result?.assessment) {
          setAssessmentData(result.assessment);
          setSubmitted(true);
        }
      } catch (error) {
        console.error("GET ASSESSMENT ERROR:", error);
      }
    };

    fetchAssessment();
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSkillChange = (skill) => {
    setFormData((prev) => {
      const isSelected = prev.skills.includes(skill);

      return {
        ...prev,
        skills: isSelected
          ? prev.skills.filter((item) => item !== skill)
          : [...prev.skills, skill],
        otherSkill: skill === "Other" && isSelected ? "" : prev.otherSkill,
      };
    });
  };

  const handleUpdateAssessment = () => {
    setFormData({
      careerInterest: assessmentData?.careerInterest || "",
      otherCareer: assessmentData?.otherCareer || "",
      skillLevel: assessmentData?.skillLevel || "",
      skills: assessmentData?.skills || [],
      otherSkill: assessmentData?.otherSkill || "",
      careerGoal: assessmentData?.careerGoal || "",
      otherGoal: assessmentData?.otherGoal || "",
    });

    setSubmitted(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await dispatch(createAssessment(formData)).unwrap();

      if (result?.assessment) {
        setAssessmentData(result.assessment);
        setSubmitted(true);
      }
    } catch (error) {
      console.error("ASSESSMENT ERROR:", error);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#D7DFD2] bg-[#FAF9F4] px-4 py-3.5 text-sm sm:text-base text-[#183A37] outline-none transition-all placeholder:text-[#89968A] focus:border-[#527B50] focus:bg-white focus:ring-4 focus:ring-[#91B879]/20";

  const sectionClass =
    "rounded-3xl border border-[#E1E5D9] bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#C5D3BC] hover:shadow-md sm:p-7 lg:p-8";

  const SectionHeading = ({ number, icon: Icon, title, description }) => (
    <div className="mb-6 flex items-start gap-3 sm:gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8EFE2] text-[#355D43] sm:h-12 sm:w-12">
        <Icon size={21} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#527B50]">
          STEP {number}
        </p>

        <h2 className="mt-1 text-lg font-bold text-[#183A37] sm:text-xl">
          {title}
        </h2>

        <p className="mt-1 text-sm leading-6 text-[#758276]">{description}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0EBDD] text-[#183A37]">
      {/* Existing Sidebar - desktop and mobile/tablet */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="min-h-screen lg:ml-64">
        {/* Mobile and Tablet Header - hidden on desktop */}
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#183A37]/10 bg-[#F0EBDD]/95 px-4 py-4 backdrop-blur-md sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            aria-controls="app-sidebar"
            aria-expanded={sidebarOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#183A37] shadow-sm transition-colors hover:bg-[#91B879]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91B879]"
          >
            <BarChart3 size={22} />
          </button>

          <h1 className="text-lg font-bold text-[#183A37]">Assessment</h1>

          <div className="h-10 w-10" aria-hidden="true" />
        </div>

        <main className="px-4 pb-12 pt-8 sm:px-6 sm:pt-10 lg:px-9 lg:pt-10">
          <div className="mx-auto max-w-5xl">
            {/* Page Header */}
            <section className="relative mb-8 overflow-hidden rounded-3xl bg-[#183A37] p-6 text-white shadow-lg shadow-[#183A37]/10 sm:mb-10 sm:p-8 lg:p-10">
              <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[24px] border-white/5 sm:h-64 sm:w-64" />

              <div className="pointer-events-none absolute -bottom-16 right-24 h-36 w-36 rounded-full bg-[#91B879]/10 blur-2xl" />

              <div className="relative z-10">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#91B879]/30 bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#D5E6C8] sm:text-sm">
                  <Leaf size={15} />
                  Your Personal Career Journey
                </div>

                <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  Discover Your
                  <span className="block text-[#B8D49D]">Career Path</span>
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-6 text-[#E0E8DD]/80 sm:text-base sm:leading-7">
                  Tell us about your interests, skills, and ambitions. Build a
                  foundation for career guidance tailored to you.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#E0E8DD]/80 sm:text-sm">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                    <CheckCircle2 size={15} className="text-[#B8D49D]" />
                    Personalized assessment
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                    <Sparkles size={15} className="text-[#E5B18C]" />
                    AI-powered insights
                  </span>
                </div>
              </div>
            </section>

            {/* Assessment Completed */}
            {submitted ? (
              <section className="rounded-3xl border border-[#DCE4D5] bg-white p-6 text-center shadow-sm sm:p-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EFE2] text-[#355D43] sm:h-20 sm:w-20">
                  <CheckCircle2 size={38} strokeWidth={1.8} />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#527B50]">
                  You're on your way
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#183A37] sm:text-3xl">
                  Assessment Completed
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#758276] sm:text-base">
                  Your assessment has been saved. You can review your responses
                  below or update them whenever your goals change.
                </p>

                {assessmentData && (
                  <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#E1E5D9] bg-[#FAF9F4] p-5 text-left sm:p-7">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#183A37] text-[#D5E6C8]">
                        <Target size={20} />
                      </div>

                      <div>
                        <h3 className="font-bold text-[#183A37]">
                          Your Assessment Summary
                        </h3>

                        <p className="mt-1 text-xs text-[#758276]">
                          Your current career profile
                        </p>
                      </div>
                    </div>

                    <div className="space-y-0">
                      {[
                        {
                          label: "Career Interest",
                          value:
                            assessmentData.careerInterest === "Other"
                              ? assessmentData.otherCareer || "Other"
                              : assessmentData.careerInterest,
                        },
                        {
                          label: "Skill Level",
                          value: assessmentData.skillLevel,
                        },
                        {
                          label: "Skills",
                          value:
                            assessmentData.skills
                              ?.map((skill) =>
                                skill === "Other"
                                  ? assessmentData.otherSkill || "Other"
                                  : skill,
                              )
                              .join(", ") || "Not specified",
                        },
                        {
                          label: "Career Goal",
                          value:
                            assessmentData.careerGoal === "Other"
                              ? assessmentData.otherGoal || "Other"
                              : assessmentData.careerGoal,
                        },
                      ].map((item, index) => (
                        <div
                          key={item.label}
                          className={`flex flex-col gap-1 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6 ${
                            index !== 3 ? "border-b border-[#E1E5D9]" : ""
                          }`}
                        >
                          <span className="text-sm text-[#758276]">
                            {item.label}
                          </span>

                          <span className="break-words text-sm font-semibold text-[#183A37] sm:max-w-[65%] sm:text-right">
                            {item.value || "Not specified"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleUpdateAssessment}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#183A37] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#28534A] active:scale-[0.98] sm:w-auto"
                >
                  <PencilLine size={17} />
                  Update Assessment
                  <ArrowRight size={17} />
                </button>
              </section>
            ) : (
              <>
                {/* Form Introduction */}
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-[#183A37] sm:text-2xl">
                      Your Career Profile
                    </h2>

                    <p className="mt-1 text-sm leading-6 text-[#758276]">
                      Complete each section to personalize your journey.
                    </p>
                  </div>

                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DCE6D4] text-[#355D43] sm:flex">
                    <Target size={23} />
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 sm:space-y-6"
                >
                  {/* Step 1: Career Interest */}
                  <section className={sectionClass}>
                    <SectionHeading
                      number="01"
                      icon={BriefcaseBusiness}
                      title="Career Interest"
                      description="Which field would you like to explore?"
                    />

                    <select
                      name="careerInterest"
                      value={formData.careerInterest}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value="">Select career field</option>
                      <option value="Web Development">Web Development</option>
                      <option value="AI / ML">AI / Machine Learning</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Cyber Security">Cyber Security</option>
                      <option value="Mobile Development">
                        Mobile Development
                      </option>
                      <option value="Other">Other</option>
                    </select>

                    {formData.careerInterest === "Other" && (
                      <input
                        type="text"
                        name="otherCareer"
                        value={formData.otherCareer}
                        onChange={handleChange}
                        placeholder="Enter your career interest"
                        required
                        className={`${inputClass} mt-3`}
                      />
                    )}
                  </section>

                  {/* Step 2: Skill Level */}
                  <section className={sectionClass}>
                    <SectionHeading
                      number="02"
                      icon={GraduationCap}
                      title="Current Skill Level"
                      description="Choose the level that best describes your experience."
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {[
                        {
                          level: "Beginner",
                          detail: "I'm just getting started",
                        },
                        {
                          level: "Intermediate",
                          detail: "I know the fundamentals",
                        },
                        {
                          level: "Advanced",
                          detail: "I have solid experience",
                        },
                      ].map(({ level, detail }) => {
                        const selected = formData.skillLevel === level;

                        return (
                          <label
                            key={level}
                            className={`group flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all duration-200 sm:flex-col sm:items-start sm:p-5 ${
                              selected
                                ? "border-[#527B50] bg-[#EAF0E4] ring-2 ring-[#91B879]/30"
                                : "border-[#E1E5D9] bg-[#FAF9F4] hover:border-[#91B879] hover:bg-[#F5F7F0]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="skillLevel"
                              value={level}
                              checked={selected}
                              onChange={handleChange}
                              required
                              className="h-4 w-4 accent-[#355D43]"
                            />

                            <div>
                              <span className="block text-sm font-bold text-[#183A37]">
                                {level}
                              </span>

                              <span className="mt-1 block text-xs leading-5 text-[#758276]">
                                {detail}
                              </span>
                            </div>

                            {selected && (
                              <CheckCircle2
                                size={18}
                                className="ml-auto shrink-0 text-[#527B50] sm:ml-0"
                              />
                            )}
                          </label>
                        );
                      })}
                    </div>
                  </section>

                  {/* Step 3: Skills */}
                  <section className={sectionClass}>
                    <SectionHeading
                      number="03"
                      icon={Code2}
                      title="Your Skills"
                      description="Select the technologies and skills you already know."
                    />

                    <div className="flex flex-wrap gap-2.5">
                      {skillsList.map((skill) => {
                        const selected = formData.skills.includes(skill);

                        return (
                          <button
                            type="button"
                            key={skill}
                            aria-pressed={selected}
                            onClick={() => handleSkillChange(skill)}
                            className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200 sm:px-4 ${
                              selected
                                ? "border-[#355D43] bg-[#355D43] text-white shadow-sm"
                                : "border-[#DCE4D5] bg-[#FAF9F4] text-[#53665A] hover:border-[#91B879] hover:bg-[#EAF0E4]"
                            }`}
                          >
                            {selected && <CheckCircle2 size={15} />}
                            {skill}
                          </button>
                        );
                      })}
                    </div>

                    {formData.skills.includes("Other") && (
                      <input
                        type="text"
                        name="otherSkill"
                        value={formData.otherSkill}
                        onChange={handleChange}
                        placeholder="Enter your skill"
                        required
                        className={`${inputClass} mt-4`}
                      />
                    )}

                    <div className="mt-5 flex items-center gap-2 text-xs text-[#758276]">
                      <Sparkles size={15} className="text-[#C17D58]" />
                      {formData.skills.length} skill
                      {formData.skills.length === 1 ? "" : "s"} selected
                    </div>
                  </section>

                  {/* Step 4: Career Goal */}
                  <section className={sectionClass}>
                    <SectionHeading
                      number="04"
                      icon={Target}
                      title="Career Goal"
                      description="What role would you like to work toward?"
                    />

                    <select
                      name="careerGoal"
                      value={formData.careerGoal}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value="">Select your goal</option>
                      <option value="Full Stack Developer">
                        Full Stack Developer
                      </option>
                      <option value="AI Engineer">AI Engineer</option>
                      <option value="Data Scientist">Data Scientist</option>
                      <option value="Cyber Security Specialist">
                        Cyber Security Specialist
                      </option>
                      <option value="Mobile App Developer">
                        Mobile App Developer
                      </option>
                      <option value="Other">Other</option>
                    </select>

                    {formData.careerGoal === "Other" && (
                      <input
                        type="text"
                        name="otherGoal"
                        value={formData.otherGoal}
                        onChange={handleChange}
                        placeholder="Enter your career goal"
                        required
                        className={`${inputClass} mt-3`}
                      />
                    )}
                  </section>

                  {/* Submit */}
                  <section className="rounded-3xl bg-[#183A37] p-5 shadow-lg shadow-[#183A37]/10 sm:p-7">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#B8D49D]">
                        <Sparkles size={21} />
                      </div>

                      <div>
                        <h3 className="font-bold text-white">
                          Ready to shape your future?
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-[#E0E8DD]/75">
                          Your responses will help personalize your career
                          guidance and next steps.
                        </p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#91B879] px-5 py-4 text-sm font-bold text-[#183A37] transition-all hover:bg-[#A8CA92] active:scale-[0.99] sm:text-base"
                    >
                      Complete Assessment
                      <ChevronRight size={19} />
                    </button>
                  </section>

                  <p className="px-4 text-center text-xs leading-5 text-[#758276]">
                    Your answers help us create a career journey that reflects
                    your interests and goals.
                  </p>
                </form>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Assessment;
