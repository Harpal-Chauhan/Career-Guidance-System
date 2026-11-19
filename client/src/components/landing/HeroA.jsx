import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Target,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import aiRobo from "../../assets/ai.png";
import { useNavigate } from "react-router-dom";

const HeroA = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const stats = [
    {
      number: "20K+",
      title: "Students Guided",
      icon: BrainCircuit,
    },
    {
      number: "500+",
      title: "Career Paths",
      icon: Target,
    },
    {
      number: "98%",
      title: "Success Rate",
      icon: TrendingUp,
    },
    {
      number: "24/7",
      title: "AI Assistance",
      icon: Sparkles,
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative overflow-hidden bg-[#F0EBDD] text-[#183A37]">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#91B879]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#D7795B]/10 blur-3xl"
      />

      {/* Hero */}
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Left content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
            className="order-2 lg:order-1"
          >
            {/* Label */}
            <div className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-[#183A37]/10 bg-white/75 px-3 py-2 shadow-sm backdrop-blur-sm sm:px-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#183A37] text-[#F0EBDD]">
                <Sparkles size={17} aria-hidden="true" />
              </span>

              <span className="text-xs font-semibold tracking-wide text-[#183A37] sm:text-sm">
                AI-Powered Career Guidance
              </span>
            </div>

            {/* Heading */}
            <h1 className="max-w-2xl text-[clamp(2.65rem,7vw,4.5rem)] font-extrabold leading-[1.07] tracking-tight text-[#183A37]">
              Your Career.
              <br />
              <span className="relative inline-block text-[#527B50]">
                Your Future.
              </span>
              <br />
              Our Guidance.
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-[#183A37]/75 sm:mt-7 sm:text-lg sm:leading-8">
              Discover the right career path with personalized AI
              recommendations, skill analysis, and practical guidance designed
              around your goals.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={() => navigate("/login")}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#183A37] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#183A37]/15 transition-colors hover:bg-[#28534B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50] focus-visible:ring-offset-2 sm:w-auto sm:text-base"
              >
                Get Started
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </motion.button>

              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={() => navigate("/login")}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#183A37]/20 bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#183A37] transition-colors hover:border-[#91B879] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50] focus-visible:ring-offset-2 sm:w-auto sm:text-base"
              >
                Explore Platform
              </motion.button>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-col gap-3 text-sm text-[#183A37]/75 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={18}
                  className="shrink-0 text-[#527B50]"
                  aria-hidden="true"
                />
                <span>Personalized Recommendations</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={18}
                  className="shrink-0 text-[#527B50]"
                  aria-hidden="true"
                />
                <span>AI-Based Insights</span>
              </div>
            </div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
            className="order-1 lg:order-2"
          >
            <div className="relative mx-auto flex min-h-[340px] w-full max-w-[560px] items-center justify-center sm:min-h-[460px] lg:min-h-[500px]">
              {/* Main circle */}
              <div
                aria-hidden="true"
                className="absolute h-[245px] w-[245px] rounded-full border border-[#91B879]/40 bg-[#91B879]/15 sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]"
              />

              {/* Dashed circle */}
              <div
                aria-hidden="true"
                className="absolute h-[205px] w-[205px] rounded-full border border-dashed border-[#527B50]/40 sm:h-[300px] sm:w-[300px] lg:h-[350px] lg:w-[350px]"
              />

              {/* Soft background */}
              <div
                aria-hidden="true"
                className="absolute h-44 w-44 rounded-full bg-white/80 blur-2xl sm:h-64 sm:w-64"
              />

              {/* AI Robot */}
              <motion.img
                src={aiRobo}
                alt="AI Career Assistant"
                loading="eager"
                fetchPriority="high"
                animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                className="relative z-10 w-[205px] max-w-[70%] rounded-2xl object-contain sm:w-[300px] lg:w-[365px]"
              />

              {/* Career match card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : 0.3,
                }}
                className="absolute left-0 top-5 z-20 rounded-2xl border border-[#183A37]/10 bg-white/95 px-2.5 py-3 shadow-xl shadow-[#183A37]/10 backdrop-blur-sm sm:left-1 sm:top-10 sm:px-4"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#91B879]/25 text-[#183A37] sm:h-10 sm:w-10">
                    <Target size={19} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-[10px] text-[#183A37]/60 sm:text-xs">
                      Career Match
                    </p>
                    <p className="text-xs font-bold text-[#183A37] sm:text-sm">
                      94% Suitable
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Career growth card */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : 0.45,
                }}
                className="absolute bottom-5 right-0 z-20 rounded-2xl border border-[#183A37]/10 bg-white/95 px-2.5 py-3 shadow-xl shadow-[#183A37]/10 backdrop-blur-sm sm:bottom-10 sm:right-1 sm:px-4"
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D7795B]/15 text-[#A95237] sm:h-10 sm:w-10">
                    <TrendingUp size={19} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-[10px] text-[#183A37]/60 sm:text-xs">
                      Career Growth
                    </p>
                    <p className="text-xs font-bold text-[#183A37] sm:text-sm">
                      High Potential
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* AI status */}
              <div className="absolute right-2 top-1 z-20 hidden items-center gap-2 rounded-full border border-[#183A37]/10 bg-white/95 px-3 py-2 shadow-md sm:flex lg:right-0">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#91B879] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#527B50]" />
                </span>
                <span className="text-xs font-medium text-[#183A37]/75">
                  AI Analysis Active
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative border-y border-[#183A37]/10 bg-white/75">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.4,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                  }}
                  className={`
                    flex flex-col items-center justify-center
                    px-2 py-6 text-center sm:px-3 lg:py-8
                    ${index < 2 ? "border-b lg:border-b-0" : ""}
                    ${index % 2 === 0 ? "border-r" : ""}
                    lg:border-r
                    ${index === 3 ? "lg:border-r-0" : ""}
                    border-[#183A37]/10
                  `}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#91B879]/20 text-[#183A37] sm:h-11 sm:w-11">
                    <Icon size={20} aria-hidden="true" />
                  </div>

                  <h2 className="text-2xl font-extrabold tracking-tight text-[#183A37] sm:text-3xl">
                    {item.number}
                  </h2>

                  <p className="mt-1 text-[11px] font-medium text-[#183A37]/65 sm:text-sm">
                    {item.title}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroA;
