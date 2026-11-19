import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  UserPlus,
  BrainCircuit,
  Map,
  Trophy,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Profile",
    desc: "Enter your education, skills, interests, and career preferences.",
  },
  {
    icon: BrainCircuit,
    title: "AI Analysis",
    desc: "Our AI analyzes your profile, skills, interests, and career goals.",
  },
  {
    icon: Map,
    title: "Career Roadmap",
    desc: "Receive a personalized roadmap with skills and learning recommendations.",
  },
  {
    icon: Trophy,
    title: "Achieve Success",
    desc: "Follow your roadmap, track progress, and become job-ready with confidence.",
  },
];

const HowItWorks = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#F0EBDD] py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#91B879]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#D7795B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#91B879]/40 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-sm">
            <Sparkles size={15} className="text-[#527B50]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#527B50] sm:text-sm">
              How It Works
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#183A37] sm:text-4xl lg:text-5xl">
            Start Your Career Journey
            <span className="mt-2 block text-[#527B50]">
              One Step at a Time
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#52645B] sm:mt-6 sm:text-base sm:leading-8">
            Complete four simple steps and let AI guide you toward a career that
            matches your skills, interests, and goals.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative mt-12 sm:mt-16">
          {/* Desktop Connecting Line */}
          <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-[#91B879]/60 lg:block" />

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion ? 0 : index * 0.1,
                  }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="relative"
                >
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-[#91B879]/35 bg-white/85 p-6 shadow-[0_8px_30px_rgba(24,58,55,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#527B50]/50 hover:shadow-[0_18px_40px_rgba(24,58,55,0.12)] sm:p-7">
                    {/* Top Accent */}
                    <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-[#183A37] via-[#527B50] to-[#91B879]" />

                    {/* Step Number */}
                    <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#91B879]/40 bg-[#F0EBDD] text-xs font-extrabold text-[#183A37] transition-colors duration-300 group-hover:bg-[#183A37] group-hover:text-white">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Icon */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#91B879]/40 bg-[#F0EBDD] text-[#183A37] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#183A37] group-hover:text-[#F0EBDD]">
                      <Icon size={27} strokeWidth={1.8} />
                    </div>

                    {/* Content */}
                    <div className="mt-6">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#789078]">
                        Step {index + 1}
                      </p>

                      <h3 className="mt-2 text-lg font-bold text-[#183A37] transition-colors duration-300 group-hover:text-[#527B50] sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#617067]">
                        {step.desc}
                      </p>
                    </div>

                    {/* Bottom Detail */}
                    <div className="mt-6 flex items-center gap-2 border-t border-[#91B879]/25 pt-4 text-xs font-semibold text-[#527B50]">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#91B879]/20">
                        <ArrowRight size={13} />
                      </span>
                      <span>
                        {index === 0 && "Set your foundation"}
                        {index === 1 && "Discover your strengths"}
                        {index === 2 && "Plan your next move"}
                        {index === 3 && "Turn goals into progress"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Message */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:mt-14 sm:flex-row sm:gap-4"
        >
          <p className="text-sm leading-6 text-[#617067] sm:text-base">
            Your career journey starts with one simple step.
          </p>

          <div className="inline-flex items-center gap-2 rounded-full bg-[#183A37] px-4 py-2 text-sm font-semibold text-[#F0EBDD] shadow-sm transition-colors hover:bg-[#527B50]">
            Let AI guide you
            <ArrowRight size={16} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
