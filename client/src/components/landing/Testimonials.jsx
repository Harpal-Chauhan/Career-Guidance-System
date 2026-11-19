import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Star, Quote, CheckCircle, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Computer Science Student",
    review:
      "This AI Career Guidance platform helped me choose the right career path with personalized recommendations.",
  },
  {
    name: "Priya Patel",
    role: "Software Developer",
    review:
      "The dashboard and AI suggestions made my learning journey much easier and more organized.",
  },
  {
    name: "Aman Verma",
    role: "MCA Student",
    review:
      "A modern platform with a clean interface. The career roadmap motivated me to improve my skills.",
  },
];

const Testimonials = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#F0EBDD] py-16 sm:py-20 lg:py-24"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#91B879]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#D7795B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#91B879]/40 bg-white/75 px-4 py-2 shadow-sm backdrop-blur-sm">
            <Sparkles size={15} className="text-[#527B50]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#527B50] sm:text-sm">
              Testimonials
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#183A37] sm:text-4xl lg:text-5xl">
            What Our Users Say
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#617067] sm:text-base sm:leading-8 lg:text-lg">
            Discover how AI-powered career guidance can help students and
            professionals explore opportunities and plan their next steps.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="mt-12 grid gap-6 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.1,
              }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#91B879]/35 bg-white/85 p-5 shadow-[0_8px_30px_rgba(24,58,55,0.05)] transition-all duration-300 hover:border-[#527B50]/50 hover:shadow-[0_18px_40px_rgba(24,58,55,0.12)] sm:p-7"
            >
              {/* Top Accent */}
              <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-[#183A37] via-[#527B50] to-[#91B879]" />

              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={16}
                      className="fill-[#D7795B] text-[#D7795B]"
                    />
                  ))}
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#91B879]/30 bg-[#F0EBDD] text-[#527B50] transition-colors duration-300 group-hover:bg-[#183A37] group-hover:text-[#F0EBDD]">
                  <Quote size={20} />
                </div>
              </div>

              {/* Review */}
              <div className="mt-6 flex-1">
                <p className="text-sm leading-7 text-[#52645B]">
                  “{item.review}”
                </p>
              </div>

              {/* Divider */}
              <div className="my-5 border-t border-[#91B879]/25 sm:my-6" />

              {/* User Information */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#183A37] text-lg font-bold text-[#F0EBDD] transition-colors duration-300 group-hover:bg-[#527B50]">
                  {item.name.charAt(0)}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-[#183A37]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#78867B]">
                    {item.role}
                  </p>
                </div>

                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#91B879]/20 text-[#527B50]"
                  title="Profile"
                >
                  <CheckCircle size={17} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Highlights */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.2,
          }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 text-xs text-[#617067] sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:text-sm"
        >
          <span className="flex items-center gap-2">
            <CheckCircle size={16} className="shrink-0 text-[#527B50]" />
            Personalized Guidance
          </span>

          <span className="flex items-center gap-2">
            <CheckCircle size={16} className="shrink-0 text-[#527B50]" />
            AI-Powered Insights
          </span>

          <span className="flex items-center gap-2">
            <CheckCircle size={16} className="shrink-0 text-[#527B50]" />
            Career Focused
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
