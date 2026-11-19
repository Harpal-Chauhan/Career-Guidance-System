import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Target,
  Briefcase,
  Mic,
  TrendingUp,
  BookOpen,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Career Guidance",
    desc: "Get personalized career suggestions based on your skills and interests.",
  },
  {
    icon: BookOpen,
    title: "Learning Path",
    desc: "Get AI-generated learning resources, YouTube videos, courses, and practice plans based on your target career.",
  },
  {
    icon: Target,
    title: "Skill Gap Analysis",
    desc: "Find missing skills required for your dream job and improve faster.",
  },
  {
    icon: Briefcase,
    title: "Job Recommendations",
    desc: "Discover jobs that match your profile and career goals.",
  },
  {
    icon: Mic,
    title: "AI Mock Interview",
    desc: "Practice interviews with AI and receive instant feedback.",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    desc: "Monitor your learning journey with smart analytics and reports.",
  },
];

const Features = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#F0EBDD] py-16 text-[#183A37] sm:py-20 lg:py-24"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-[#91B879]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#D7795B]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#183A37]/10 bg-white/75 px-4 py-2 text-xs font-semibold text-[#183A37] shadow-sm sm:text-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#183A37] text-[#F0EBDD]">
              <Sparkles size={15} aria-hidden="true" />
            </span>
            Platform Features
          </div>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#183A37] sm:text-4xl lg:text-5xl">
            Everything You Need To
            <span className="mt-1 block text-[#527B50]">Build Your Career</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#183A37]/70 sm:mt-6 sm:text-base sm:leading-8 lg:text-lg">
            Our AI-powered platform provides practical tools and personalized
            insights to help you discover, prepare for, and achieve your career
            goals.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                }}
                className="
                  group relative flex min-h-[230px] flex-col overflow-hidden
                  rounded-2xl border border-[#183A37]/10
                  bg-white/75 p-5 shadow-sm
                  transition-[transform,border-color,box-shadow,background-color]
                  duration-300 ease-out
                  hover:-translate-y-1 hover:border-[#91B879]
                  hover:bg-white hover:shadow-xl hover:shadow-[#183A37]/[0.08]
                  sm:min-h-[245px] sm:p-6 lg:p-7
                "
              >
                {/* Soft hover decoration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#91B879]/0 transition-colors duration-300 group-hover:bg-[#91B879]/15"
                />

                {/* Icon and arrow */}
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#91B879]/40 bg-[#91B879]/20 text-[#183A37] transition-colors duration-300 group-hover:border-[#183A37] group-hover:bg-[#183A37] group-hover:text-[#F0EBDD] sm:h-13 sm:w-13">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#183A37]/10 bg-[#F0EBDD]/70 text-[#183A37]/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#91B879] group-hover:bg-[#91B879]/20 group-hover:text-[#183A37]"
                  >
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                {/* Content */}
                <div className="relative mt-6 flex-1 sm:mt-7">
                  <h3 className="text-lg font-bold leading-snug text-[#183A37] transition-colors duration-300 group-hover:text-[#527B50] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#183A37]/70 sm:leading-7">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom accent */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-5 right-5 h-0.5 origin-left scale-x-0 bg-[#91B879] transition-transform duration-300 group-hover:scale-x-100 sm:left-6 sm:right-6 lg:left-7 lg:right-7"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
