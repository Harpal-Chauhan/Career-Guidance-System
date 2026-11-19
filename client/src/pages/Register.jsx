import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Check,
  ChevronLeft,
  ChevronRight,
  Leaf,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { register } from "../redux/thunk/userThunk";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const skillsList = [
    "C",
    "C++",
    "Java",
    "Python",
    "JavaScript",
    "React",
    "Node.js",
    "SQL",
    "HTML",
    "CSS",
    "Communication",
    "Problem Solving",
    "Other",
  ];

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    education: "",
    otherEducation: "",
    careerInterest: "",
    otherCareer: "",
    skills: [],
    otherSkill: "",
    skillLevel: "",
    careerGoal: "",
    otherGoal: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSkillChange = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((item) => item !== skill)
        : [...prev.skills, skill],
    }));
  };

  const nextStep = () => {
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (formData.fullName.trim().length < 2 || formData.fullName.trim().length > 80) {
      toast.error("Full name must be between 2 and 80 characters.");
      return;
    }

    if (formData.password.length > 72) {
      toast.error("Password cannot exceed 72 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!formData.education || !formData.careerInterest) {
      toast.error("Please complete your education and career interest.");
      return;
    }

    if (formData.education === "Other" && !formData.otherEducation.trim()) {
      toast.error("Please specify your education.");
      return;
    }

    if (formData.careerInterest === "Other" && !formData.otherCareer.trim()) {
      toast.error("Please specify your career interest.");
      return;
    }

    if (formData.skills.length === 0) {
      toast.error("Please select at least one skill.");
      return;
    }

    if (formData.skills.includes("Other") && !formData.otherSkill.trim()) {
      toast.error("Please specify your skill.");
      return;
    }

    if (!formData.skillLevel || !formData.careerGoal) {
      toast.error("Please select your skill level and career goal.");
      return;
    }

    if (formData.careerGoal === "Other" && !formData.otherGoal.trim()) {
      toast.error("Please specify your career goal.");
      return;
    }

    if (!formData.agree) {
      toast.error("Please agree to the Terms & Conditions.");
      return;
    }

    const { confirmPassword, agree, ...registrationData } = formData;
    setIsSubmitting(true);

    try {
      await dispatch(register({
        ...registrationData,
        fullName: registrationData.fullName.trim().replace(/\s+/g, " "),
        email: registrationData.email.trim().toLowerCase(),
      })).unwrap();
      toast.success("Account created successfully!");
      navigate("/login");
    } catch (error) {
      const message = typeof error === "string"
        ? error
        : error?.message || error?.data?.message || "Registration failed. Please try again.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#183A37]/15 bg-[#F0EBDD]/40 px-4 py-3.5 text-sm text-[#183A37] outline-none transition placeholder:text-[#183A37]/45 focus:border-[#527B50] focus:ring-2 focus:ring-[#91B879]/30";

  const selectClass = `${inputClass} cursor-pointer bg-white`;

  const labelClass = "mb-2 block text-sm font-semibold text-[#183A37]";

  const passwordInputClass = `${inputClass} pr-12`;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F0EBDD] px-4 py-8 sm:px-6 lg:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#91B879]/25 blur-3xl sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#D7795B]/15 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Brand */}
        <Link
          to="/"
          className="mb-7 flex items-center justify-center gap-2.5"
          aria-label="HARRY AI home"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#183A37] text-[#F0EBDD] shadow-md">
            <Leaf size={23} />
          </span>
          <span className="text-2xl font-extrabold tracking-tight text-[#183A37]">
            HARRY <span className="text-[#527B50]">AI</span>
          </span>
        </Link>

        <section className="rounded-3xl border border-[#183A37]/10 bg-white/90 p-5 shadow-[0_20px_60px_-20px_rgba(24,58,55,0.22)] backdrop-blur-sm sm:p-8 md:p-9">
          {/* Header */}
          <header className="mb-7 text-center sm:mb-8">
            <span className="mb-4 inline-flex rounded-full border border-[#91B879]/40 bg-[#91B879]/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#183A37]">
              YOUR CAREER JOURNEY STARTS HERE
            </span>

            <h1 className="text-2xl font-bold tracking-tight text-[#183A37] sm:text-3xl">
              Create Your Account
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#183A37]/65">
              {step === 1
                ? "Start with your personal information."
                : "Tell us about your skills and career goals."}
            </p>
          </header>

          {/* Step indicator */}
          <div className="mb-8 flex items-center justify-center">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                  step === 1
                    ? "bg-[#183A37] text-white"
                    : "bg-[#527B50] text-white"
                }`}
              >
                {step === 1 ? "1" : <Check size={17} />}
              </span>
              <span
                className={`text-sm font-semibold ${
                  step === 1 ? "text-[#183A37]" : "text-[#527B50]"
                }`}
              >
                Personal
              </span>
            </div>

            <div
              className={`mx-3 h-px w-10 sm:mx-5 sm:w-20 ${
                step === 2 ? "bg-[#527B50]" : "bg-[#183A37]/15"
              }`}
            />

            <div className="flex items-center gap-2">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                  step === 2
                    ? "bg-[#183A37] text-white"
                    : "bg-[#183A37]/10 text-[#183A37]/55"
                }`}
              >
                2
              </span>
              <span
                className={`text-sm font-semibold ${
                  step === 2 ? "text-[#183A37]" : "text-[#183A37]/50"
                }`}
              >
                Career
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    minLength={2}
                    maxLength={80}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    maxLength={254}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="password" className={labelClass}>
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create password"
                        autoComplete="new-password"
                        required
                        minLength={6}
                        maxLength={72}
                        className={passwordInputClass}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#527B50] transition hover:bg-[#91B879]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50]"
                      >
                        {showPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className={labelClass}>
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm password"
                        autoComplete="new-password"
                        required
                        minLength={6}
                        maxLength={72}
                        className={passwordInputClass}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#527B50] transition hover:bg-[#91B879]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50]"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={nextStep}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#183A37] px-5 py-3.5 font-semibold text-white transition hover:bg-[#244D47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50] focus-visible:ring-offset-2"
                >
                  Continue
                  <ChevronRight size={18} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="education" className={labelClass}>
                    Highest Education
                  </label>
                  <select
                    id="education"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    required
                    className={selectClass}
                  >
                    <option value="">Select Education</option>
                    <option value="10th">10th</option>
                    <option value="12th">12th</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {formData.education === "Other" && (
                  <div>
                    <label htmlFor="otherEducation" className={labelClass}>
                      Specify Education
                    </label>
                    <input
                      id="otherEducation"
                      name="otherEducation"
                      value={formData.otherEducation}
                      onChange={handleChange}
                      placeholder="Enter your education"
                      required
                      className={inputClass}
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="careerInterest" className={labelClass}>
                    Career Interest
                  </label>
                  <select
                    id="careerInterest"
                    name="careerInterest"
                    value={formData.careerInterest}
                    onChange={handleChange}
                    required
                    className={selectClass}
                  >
                    <option value="">Select Career Interest</option>
                    <option value="Software Development">
                      Software Development
                    </option>
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile App Development">
                      Mobile App Development
                    </option>
                    <option value="Artificial Intelligence">
                      Artificial Intelligence
                    </option>
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Data Science">Data Science</option>
                    <option value="Cyber Security">Cyber Security</option>
                    <option value="Cloud Computing">Cloud Computing</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="DevOps">DevOps</option>
                    <option value="Game Development">Game Development</option>
                    <option value="Blockchain">Blockchain</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Business Analytics">
                      Business Analytics
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {formData.careerInterest === "Other" && (
                  <div>
                    <label htmlFor="otherCareer" className={labelClass}>
                      Specify Career Interest
                    </label>
                    <input
                      id="otherCareer"
                      name="otherCareer"
                      value={formData.otherCareer}
                      onChange={handleChange}
                      placeholder="Enter your career interest"
                      required
                      className={inputClass}
                    />
                  </div>
                )}

                <div>
                  <p className={labelClass}>Skills</p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {skillsList.map((skill) => {
                      const selected = formData.skills.includes(skill);

                      return (
                        <label
                          key={skill}
                          className={`flex min-w-0 cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-sm transition ${
                            selected
                              ? "border-[#527B50] bg-[#91B879]/20 text-[#183A37]"
                              : "border-[#183A37]/15 text-[#183A37]/75 hover:border-[#91B879] hover:bg-[#F0EBDD]/60"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => handleSkillChange(skill)}
                            className="h-4 w-4 shrink-0 accent-[#527B50]"
                          />
                          <span className="break-words">{skill}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {formData.skills.includes("Other") && (
                  <div>
                    <label htmlFor="otherSkill" className={labelClass}>
                      Specify Skill
                    </label>
                    <input
                      id="otherSkill"
                      name="otherSkill"
                      value={formData.otherSkill}
                      onChange={handleChange}
                      placeholder="Enter your skill"
                      required
                      className={inputClass}
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="skillLevel" className={labelClass}>
                      Skill Level
                    </label>
                    <select
                      id="skillLevel"
                      name="skillLevel"
                      value={formData.skillLevel}
                      onChange={handleChange}
                      required
                      className={selectClass}
                    >
                      <option value="">Select Level</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="careerGoal" className={labelClass}>
                      Career Goal
                    </label>
                    <select
                      id="careerGoal"
                      name="careerGoal"
                      value={formData.careerGoal}
                      onChange={handleChange}
                      required
                      className={selectClass}
                    >
                      <option value="">Select Career Goal</option>
                      <option value="Software Engineer">
                        Software Engineer
                      </option>
                      <option value="AI Engineer">AI Engineer</option>
                      <option value="Data Scientist">Data Scientist</option>
                      <option value="Cyber Security Expert">
                        Cyber Security Expert
                      </option>
                      <option value="Full Stack Developer">
                        Full Stack Developer
                      </option>
                      <option value="Entrepreneur">Entrepreneur</option>
                      <option value="Government Officer">
                        Government Officer
                      </option>
                      <option value="Higher Studies">Higher Studies</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {formData.careerGoal === "Other" && (
                  <div>
                    <label htmlFor="otherGoal" className={labelClass}>
                      Specify Career Goal
                    </label>
                    <input
                      id="otherGoal"
                      name="otherGoal"
                      value={formData.otherGoal}
                      onChange={handleChange}
                      placeholder="Enter your career goal"
                      required
                      className={inputClass}
                    />
                  </div>
                )}

                <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#183A37]/10 bg-[#F0EBDD]/40 p-4">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={formData.agree}
                    onChange={handleChange}
                    required
                    className="mt-1 h-4 w-4 shrink-0 accent-[#527B50]"
                  />
                  <span className="text-sm leading-6 text-[#183A37]/75">
                    I agree to the{" "}
                    <span className="font-semibold text-[#527B50]">
                      Terms & Conditions
                    </span>{" "}
                    and consent to AI-based career guidance.
                  </span>
                </label>

                <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#183A37]/20 px-5 py-3.5 font-semibold text-[#183A37] transition hover:bg-[#F0EBDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50] sm:w-1/3"
                  >
                    <ChevronLeft size={18} />
                    Back
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#183A37] disabled:cursor-not-allowed disabled:opacity-60 px-5 py-3.5 font-semibold text-white transition hover:bg-[#244D47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50] focus-visible:ring-offset-2 sm:flex-1"
                  >
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                    {!isSubmitting && <Check size={18} />}
                  </button>
                </div>
              </div>
            )}
          </form>

          <div className="mt-7 border-t border-[#183A37]/10 pt-6 text-center">
            <p className="text-sm text-[#183A37]/65">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#527B50] underline-offset-4 transition hover:text-[#183A37] hover:underline"
              >
                Login here
              </Link>
            </p>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-[#183A37]/55">
          AI Career Guidance Platform
        </p>
      </div>
    </main>
  );
};

export default Register;
