import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Target,
  TrendingUp,
  CheckCircle,
  LayoutDashboard,
  Map,
  Briefcase,
  Settings,
  Sparkles,
  ArrowUpRight,
  BarChart3,
} from "lucide-react";

const DashboardPreview = () => {
  const shouldReduceMotion = useReducedMotion();

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "Career Roadmap", icon: Map },
    { name: "AI Assistant", icon: BrainCircuit },
    { name: "Job Recommendations", icon: Briefcase },
    { name: "Progress", icon: BarChart3 },
    { name: "Settings", icon: Settings },
  ];

  const recommendations = [
    {
      title: "Learn React Advanced Concepts",
      category: "Skill Development",
    },
    {
      title: "Build a Full Stack MERN Project",
      category: "Project",
    },
    {
      title: "Practice AI Mock Interview",
      category: "Interview",
    },
    {
      title: "Complete JavaScript Roadmap",
      category: "Learning",
    },
  ];

  const stats = [
    {
      number: "92%",
      label: "Career Score",
      icon: BrainCircuit,
    },
    {
      number: "14",
      label: "Skills Completed",
      icon: Target,
    },
    {
      number: "81%",
      label: "Job Ready",
      icon: TrendingUp,
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="dashboard-preview"
      className="relative overflow-hidden bg-[#F0EBDD] py-16 text-[#183A37] sm:py-20 lg:py-24"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-72 w-72 rounded-full bg-[#91B879]/20 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-32 h-80 w-80 rounded-full bg-[#D7795B]/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#183A37]/10 bg-white/75 px-4 py-2 shadow-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#183A37] text-[#F0EBDD]">
              <Sparkles size={16} aria-hidden="true" />
            </span>

            <span className="text-xs font-bold uppercase tracking-[0.13em] text-[#183A37] sm:text-sm sm:tracking-[0.15em]">
              Dashboard Preview
            </span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#183A37] sm:text-4xl lg:text-5xl">
            Your AI Career Dashboard
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#183A37]/70 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            Track your career progress, discover opportunities, and get
            personalized AI recommendations from one powerful dashboard.
          </p>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 28, scale: 0.985 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
          viewport={{ once: true, amount: 0.1 }}
          className="relative mt-10 overflow-hidden rounded-2xl border border-[#183A37]/15 bg-white shadow-2xl shadow-[#183A37]/10 sm:mt-14 sm:rounded-3xl lg:mt-16"
        >
          {/* Top bar */}
          <div className="flex h-14 items-center justify-between border-b border-[#183A37]/10 bg-white px-3 sm:h-[68px] sm:px-6 lg:px-7">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#183A37] text-[#F0EBDD] sm:h-10 sm:w-10">
                <BrainCircuit size={20} aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-extrabold tracking-tight text-[#183A37] sm:text-base">
                  HARRY AI
                </p>
                <p className="hidden text-[10px] text-[#183A37]/55 sm:block">
                  Career Dashboard
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#91B879]/40 bg-[#91B879]/15 px-2.5 py-1.5 sm:px-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#527B50] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#527B50]" />
              </span>
              <span className="text-[10px] font-semibold text-[#183A37] sm:text-xs">
                AI Active
              </span>
            </div>
          </div>

          {/* Dashboard body */}
          <div className="grid lg:grid-cols-[220px_minmax(0,1fr)]">
            {/* Sidebar */}
            <aside className="hidden border-r border-[#183A37]/10 bg-[#F0EBDD]/50 p-5 lg:block">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#183A37]/50">
                Main Menu
              </p>

              <nav
                aria-label="Dashboard preview navigation"
                className="space-y-1.5"
              >
                {menuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.name}
                      aria-current={item.active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold transition-colors ${
                        item.active
                          ? "bg-[#183A37] text-[#F0EBDD] shadow-sm"
                          : "text-[#183A37]/65"
                      }`}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>{item.name}</span>

                      {item.active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#91B879]" />
                      )}
                    </div>
                  );
                })}
              </nav>

              {/* AI insight */}
              <div className="mt-8 rounded-2xl border border-[#91B879]/40 bg-[#91B879]/15 p-4">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#183A37] text-[#F0EBDD]">
                  <Sparkles size={16} aria-hidden="true" />
                </div>

                <p className="text-xs font-bold text-[#183A37]">AI Insight</p>
                <p className="mt-1.5 text-[10px] leading-5 text-[#183A37]/70">
                  Your career progress is improving this month.
                </p>
              </div>
            </aside>

            {/* Main dashboard */}
            <main className="min-w-0 bg-white p-4 sm:p-6 lg:p-7">
              {/* Dashboard header */}
              <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-7 sm:flex-row sm:items-center sm:gap-4">
                <div className="min-w-0">
                  <p className="mb-1 text-[11px] text-[#183A37]/50 sm:text-xs">
                    Your career overview
                  </p>
                  <h3 className="text-lg font-extrabold tracking-tight text-[#183A37] sm:text-2xl">
                    Welcome Back!
                  </h3>
                  <p className="mt-1 text-xs text-[#183A37]/60 sm:text-sm">
                    Keep moving towards your career goals.
                  </p>
                </div>

                <div className="inline-flex self-start items-center gap-2 rounded-xl border border-[#91B879]/40 bg-[#91B879]/15 px-3 py-2 sm:self-auto">
                  <Sparkles
                    size={14}
                    className="text-[#527B50]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-semibold text-[#183A37] sm:text-xs">
                    AI Analysis Active
                  </span>
                </div>
              </div>

              {/* Stats cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-[#183A37]/10 bg-[#F0EBDD]/40 p-4 transition-colors hover:border-[#91B879] sm:p-5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#183A37] text-[#F0EBDD]">
                          <Icon size={18} aria-hidden="true" />
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="text-[#527B50]"
                          aria-hidden="true"
                        />
                      </div>

                      <h4 className="mt-4 text-2xl font-extrabold tracking-tight text-[#183A37] sm:mt-5 sm:text-3xl">
                        {stat.number}
                      </h4>
                      <p className="mt-1 text-xs text-[#183A37]/65">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Lower dashboard sections */}
              <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-5">
                {/* Progress */}
                <section className="rounded-2xl border border-[#183A37]/10 p-4 sm:p-5 lg:col-span-2">
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-[#183A37]">
                        Career Progress
                      </h4>
                      <p className="mt-1 text-[11px] text-[#183A37]/55">
                        Overall learning journey
                      </p>
                    </div>

                    <span className="text-sm font-extrabold text-[#527B50]">
                      78%
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-label="Career progress"
                    aria-valuenow={78}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2.5 overflow-hidden rounded-full bg-[#183A37]/10"
                  >
                    <div className="h-full w-[78%] rounded-full bg-[#527B50]" />
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#183A37]/10 bg-[#F0EBDD]/45 p-3">
                      <p className="text-xl font-extrabold text-[#183A37]">
                        24
                      </p>
                      <p className="mt-1 text-[10px] text-[#183A37]/55">
                        Tasks Done
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#183A37]/10 bg-[#F0EBDD]/45 p-3">
                      <p className="text-xl font-extrabold text-[#183A37]">8</p>
                      <p className="mt-1 text-[10px] text-[#183A37]/55">
                        Goals
                      </p>
                    </div>
                  </div>
                </section>

                {/* AI recommendations */}
                <section className="min-w-0 rounded-2xl border border-[#183A37]/10 p-4 sm:p-5 lg:col-span-3">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-[#183A37]">
                        AI Recommendations
                      </h4>
                      <p className="mt-1 text-[11px] text-[#183A37]/55">
                        Suggested next steps
                      </p>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/25 text-[#183A37]">
                      <Sparkles size={17} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {recommendations.map((item) => (
                      <div
                        key={item.title}
                        className="flex min-w-0 items-center gap-3 rounded-xl border border-transparent bg-[#F0EBDD]/40 p-3 transition-colors hover:border-[#91B879]/50 hover:bg-[#91B879]/10"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/25 text-[#183A37]">
                          <CheckCircle size={16} aria-hidden="true" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="break-words text-xs font-semibold leading-5 text-[#183A37]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#183A37]/55">
                            {item.category}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-[#527B50]"
                          aria-hidden="true"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </main>
          </div>
        </motion.div>

        {/* Bottom highlights */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
          viewport={{ once: true }}
          className="mt-7 flex flex-col items-center justify-center gap-3 text-xs text-[#183A37]/65 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3"
        >
          {[
            "Personalized insights",
            "Learning progress",
            "AI recommendations",
          ].map((label) => (
            <span key={label} className="flex items-center gap-2">
              <CheckCircle
                size={15}
                className="shrink-0 text-[#527B50]"
                aria-hidden="true"
              />
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;
