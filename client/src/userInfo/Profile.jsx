import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  User,
  Mail,
  GraduationCap,
  Briefcase,
  Target,
  Code2,
  CheckCircle2,
  BrainCircuit,
  Leaf,
  Menu,
} from "lucide-react";

import Sidebar from "../components/sidebar/Sidebar";
import { getAssessment } from "../redux/thunk/userThunk";
import { normalizeAssessmentSkills } from "../utils/skills";

const Profile = () => {
  const dispatch = useDispatch();
  const userState = useSelector((state) => state.user);
  const user = userState?.user || {};
  const assessment = userState?.assessment;

  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (user?._id) {
      dispatch(getAssessment());
    }
  }, [dispatch, user?._id]);

  // Assessment is the canonical source: registration-time skills are not merged.
  const skills = normalizeAssessmentSkills(assessment);

  const getValue = (assessmentValue, userValue, otherValue) => {
    const value = assessmentValue || userValue;

    if (value === "Other") {
      return otherValue || "Not Set";
    }

    return value || "Not Set";
  };

  const education = getValue(
    assessment?.education,
    user?.education,
    assessment?.otherEducation || user?.otherEducation,
  );

  const careerInterest = getValue(
    assessment?.careerInterest,
    user?.careerInterest,
    assessment?.otherCareer || user?.otherCareer,
  );

  const careerGoal = getValue(
    assessment?.careerGoal,
    user?.careerGoal,
    assessment?.otherGoal || user?.otherGoal,
  );

  const skillLevel = assessment?.skillLevel || user?.skillLevel || "Not Set";

  // Profile completion fields
  const profileFields = [
    Boolean(user?.fullName),
    Boolean(user?.email),
    education !== "Not Set",
    careerInterest !== "Not Set",
    careerGoal !== "Not Set",
    skills.length > 0,
    skillLevel !== "Not Set",
  ];

  const completedFields = profileFields.filter(Boolean).length;

  const profileCompletion = Math.round(
    (completedFields / profileFields.length) * 100,
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0EBDD] text-[#183A37]">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Sidebar Overlay */}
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

        <h1 className="text-lg font-bold text-[#183A37]">My Profile</h1>

        <div className="h-10 w-10" aria-hidden="true" />
      </div>

      <main className="min-h-screen px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:ml-64 lg:px-8 lg:pt-9">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* PROFILE HEADER */}
          <section className="overflow-hidden rounded-3xl border border-[#D6DFCE] bg-white shadow-sm">
            <div className="h-2 bg-[#91B879]" />

            <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-8">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#183A37] text-[#F0EBDD]">
                <User size={38} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1 text-sm font-semibold text-[#527B50]">
                  YOUR PROFILE
                </p>

                <h1 className="break-words text-2xl font-bold sm:text-3xl">
                  {user?.fullName || "Your Name"}
                </h1>

                <p className="mt-2 break-words text-sm text-slate-600">
                  {careerGoal === "Not Set"
                    ? "Set your career goal and start planning your future."
                    : careerGoal}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F0E2] px-3 py-1.5 text-xs font-semibold text-[#183A37]">
                    <BrainCircuit size={14} />
                    AI Career Explorer
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F0EBDD] px-3 py-1.5 text-xs font-semibold text-[#527B50]">
                    <Leaf size={14} />
                    Keep Growing
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* PERSONAL AND CAREER INFORMATION */}
          <section className="rounded-3xl border border-[#D6DFCE] bg-white p-5 shadow-sm sm:p-8">
            <SectionHeading
              title="Personal & Career Information"
              subtitle="Your account details and assessment preferences"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InfoItem
                icon={<User size={18} />}
                label="Full Name"
                value={user?.fullName}
              />

              <InfoItem
                icon={<Mail size={18} />}
                label="Email"
                value={user?.email}
              />

              <InfoItem
                icon={<GraduationCap size={18} />}
                label="Education"
                value={education}
              />

              <InfoItem
                icon={<Briefcase size={18} />}
                label="Career Interest"
                value={careerInterest}
              />

              <InfoItem
                icon={<Target size={18} />}
                label="Career Goal"
                value={careerGoal}
              />

              <InfoItem
                icon={<BrainCircuit size={18} />}
                label="Skill Level"
                value={skillLevel}
              />
            </div>
          </section>

          {/* SKILLS */}
          <section className="rounded-3xl border border-[#D6DFCE] bg-white p-5 shadow-sm sm:p-8">
            <SectionHeading
              title="My Skills"
              subtitle="Skills saved in your career assessment"
            />

            {skills.length > 0 ? (
              <>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <span
                      key={skill.toLowerCase()}
                      className="inline-flex max-w-full items-center gap-2 break-words rounded-xl border border-[#C9DCC0] bg-[#E8F0E2] px-4 py-2 text-sm font-medium text-[#183A37]"
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-[#527B50]"
                      />
                      {skill}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm text-slate-500">
                  Total skills: {skills.length}
                </p>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#C9DCC0] bg-[#F8F8F2] p-6 text-center">
                <Code2 size={30} className="mx-auto mb-2 text-[#527B50]" />

                <p className="font-semibold text-[#183A37]">
                  No skills added yet
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Complete your career assessment to display your skills here.
                </p>
              </div>
            )}
          </section>

          {/* PROFILE COMPLETION */}
          <section className="rounded-3xl border border-[#D6DFCE] bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Profile Completion</h2>

                <p className="mt-1 text-sm text-slate-500">
                  Keep your career information up to date.
                </p>
              </div>

              <span className="rounded-xl bg-[#E8F0E2] px-4 py-2 text-lg font-bold text-[#183A37]">
                {profileCompletion}%
              </span>
            </div>

            <div
              className="mt-5 h-3 overflow-hidden rounded-full bg-[#E8EDE3]"
              role="progressbar"
              aria-valuenow={profileCompletion}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Profile completion"
            >
              <div
                className="h-full rounded-full bg-[#527B50] transition-all duration-500"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                ["Personal Information", profileFields[0] && profileFields[1]],
                ["Education", profileFields[2]],
                ["Career Interest", profileFields[3]],
                ["Career Goal", profileFields[4]],
                ["Skills", profileFields[5]],
                ["Skill Level", profileFields[6]],
              ].map(([label, completed]) => (
                <div key={label} className="flex items-center gap-2 text-sm">
                  <CheckCircle2
                    size={17}
                    className={completed ? "text-[#527B50]" : "text-slate-300"}
                  />

                  <span className="text-slate-600">{label}</span>

                  <span
                    className={`ml-auto text-xs font-semibold ${
                      completed ? "text-[#527B50]" : "text-slate-400"
                    }`}
                  >
                    {completed ? "Complete" : "Pending"}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm text-slate-500">
              {profileCompletion === 100
                ? "Your profile is complete. Keep building your skills!"
                : "Complete the missing information in your career assessment to improve your profile."}
            </p>
          </section>

          {/* FOOTER */}
          <footer className="pb-2 pt-2 text-center">
            <p className="text-sm font-semibold text-[#183A37]">
              AI Career Guidance System
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Build your skills. Reach your career goals.
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

const SectionHeading = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="text-xl font-bold text-[#183A37]">{title}</h2>

    <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
  </div>
);

const InfoItem = ({ icon, label, value }) => (
  <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#E0E6DA] bg-[#F8F8F2] p-4">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E2] text-[#183A37]">
      {icon}
    </div>

    <div className="min-w-0 flex-1">
      <p className="text-xs font-medium text-slate-500">{label}</p>

      <p className="mt-1 break-words text-sm font-semibold text-[#183A37]">
        {value || "Not Set"}
      </p>
    </div>
  </div>
);

export default Profile;
