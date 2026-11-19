import React from "react";
import { Link } from "react-router-dom";
import { BrainCircuit, Mail, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Dashboard", href: "#dashboard-preview" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
];

const services = [
  "AI Career Guidance",
  "Skill Gap Analysis",
  "Career Roadmap",
  "AI Mock Interview",
  "Job Recommendations",
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#183A37] text-[#F0EBDD]">
      {/* Subtle Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#91B879]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91B879]"
              aria-label="HARRY AI Home"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#91B879] text-[#183A37] transition-transform duration-300 group-hover:scale-105">
                <BrainCircuit size={23} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  HARRY
                  <span className="text-[#91B879]"> AI</span>
                </h2>

                <p className="mt-0.5 text-xs text-[#C4D2C4]">
                  Career Guidance Platform
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#D0DCD0]">
              An AI-powered career guidance platform helping students explore
              career paths, develop relevant skills, and plan their professional
              future.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#91B879]/25 bg-white/5 px-3 py-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#91B879]" />
              <span className="text-xs text-[#D0DCD0]">
                Your Career Journey Starts Here
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.15em] text-[#91B879]">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#D0DCD0] transition-colors duration-200 hover:text-[#91B879] focus:outline-none focus-visible:text-[#91B879]"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.15em] text-[#91B879]">
              Our Services
            </h3>

            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item}>
                  <span className="text-sm text-[#D0DCD0] transition-colors duration-200 hover:text-[#91B879]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.15em] text-[#91B879]">
              Get In Touch
            </h3>

            <p className="mb-5 max-w-xs text-sm leading-7 text-[#D0DCD0]">
              Have questions or feedback? Get in touch with us.
            </p>

            <a
              href="mailto:support@harryai.com"
              className="group flex max-w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition-colors duration-200 hover:border-[#91B879]/40 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91B879]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#91B879]/15 text-[#91B879]">
                <Mail size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A9BBA9]">
                  Email Us
                </p>

                <p className="mt-1 break-all text-sm text-[#F0EBDD] transition-colors group-hover:text-[#91B879]">
                  support@harryai.com
                </p>
              </div>
            </a>

            <p className="mt-3 text-xs leading-5 text-[#A9BBA9]">
              Replace this sample email if your project uses a different support
              address.
            </p>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="mt-10 border-t border-white/15 pt-6 sm:mt-12 lg:mt-14">
          <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
            <p className="text-xs text-[#C4D2C4]">
              © {currentYear} HARRY AI. All rights reserved.
            </p>

            <p className="text-xs text-[#C4D2C4]">
              Built with care by{" "}
              <span className="font-semibold text-[#91B879]">
                Harpal Chauhan
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
