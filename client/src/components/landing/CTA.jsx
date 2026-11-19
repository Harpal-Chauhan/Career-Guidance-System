import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle, Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CTA = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="get-started"
      className="relative overflow-hidden bg-[#F0EBDD] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 25,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative isolate overflow-hidden rounded-3xl border border-[#527B50]/30 bg-[#183A37] px-5 py-12 text-center shadow-[0_24px_70px_rgba(24,58,55,0.18)] sm:px-10 sm:py-16 lg:px-16 lg:py-20"
        >
          {/* Background Decorations */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-28 -top-32 h-72 w-72 rounded-full bg-[#91B879]/20 blur-3xl sm:h-96 sm:w-96"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-28 h-72 w-72 rounded-full bg-[#D7795B]/15 blur-3xl sm:h-96 sm:w-96"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#527B50]/20 blur-3xl sm:h-80 sm:w-80"
          />

          {/* Decorative Dots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-6 grid grid-cols-4 gap-2 opacity-30 sm:right-10 sm:top-10"
          >
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} className="h-1 w-1 rounded-full bg-[#F0EBDD]" />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-6 grid grid-cols-4 gap-2 opacity-30 sm:bottom-10 sm:left-10"
          >
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} className="h-1 w-1 rounded-full bg-[#91B879]" />
            ))}
          </div>

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-4xl">
            {/* Label */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#91B879]/40 bg-[#527B50]/30 px-4 py-2 sm:mb-6">
              <Sparkles size={15} className="shrink-0 text-[#91B879]" />

              <span className="text-[11px] font-semibold tracking-wide text-[#F0EBDD] sm:text-sm">
                AI-Powered Career Guidance
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#F0EBDD] sm:text-4xl lg:text-5xl xl:text-6xl">
              Start Your AI Career Journey
              <span className="mt-2 block text-[#91B879]">Today</span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#D0DCD0] sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
              Discover the right career path, improve your skills, and prepare
              for your future with personalized AI-powered guidance.
            </p>

            {/* CTA Button */}
            <motion.button
              type="button"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              onClick={() => navigate("/login")}
              className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#91B879] px-6 py-3.5 text-sm font-bold text-[#183A37] shadow-lg shadow-black/10 transition-colors duration-200 hover:bg-[#F0EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EBDD] focus-visible:ring-offset-2 focus-visible:ring-offset-[#183A37] sm:mt-9 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              Get Started
              <ArrowRight size={19} />
            </motion.button>

            {/* Trust Points */}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-3">
              <span className="flex items-center gap-2 text-xs text-[#D0DCD0] sm:text-sm">
                <CheckCircle size={16} className="shrink-0 text-[#91B879]" />
                Personalized Guidance
              </span>

              <span className="flex items-center gap-2 text-xs text-[#D0DCD0] sm:text-sm">
                <CheckCircle size={16} className="shrink-0 text-[#91B879]" />
                AI Recommendations
              </span>

              <span className="flex items-center gap-2 text-xs text-[#D0DCD0] sm:text-sm">
                <CheckCircle size={16} className="shrink-0 text-[#91B879]" />
                Career Roadmap
              </span>
            </div>

            {/* Closing Message */}
            <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-2 border-t border-white/15 pt-6 text-xs text-[#D0DCD0] sm:text-sm">
              <Leaf size={16} className="shrink-0 text-[#91B879]" />
              <span>
                Build your skills. Discover your path. Shape your future.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
