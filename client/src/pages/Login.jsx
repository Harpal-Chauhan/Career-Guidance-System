import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Leaf, Mail, Lock, ArrowRight } from "lucide-react";
import { useDispatch } from "react-redux";
import { login } from "../redux/thunk/userThunk";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputHandler = (e) => {
    const { name, value, checked, type } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const email = formData.email.trim();

    if (!email) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formHandling = async (e) => {
    e.preventDefault();

    if (isSubmitting || !validateForm()) return;

    setIsSubmitting(true);

    try {
      await dispatch(
        login({
          ...formData,
          email: formData.email.trim(),
        }),
      ).unwrap();

      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      const message =
        typeof error === "string"
          ? error
          : error?.message ||
            error?.error ||
            error?.data?.message ||
            "Login failed. Please check your credentials and try again.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-[#F0EBDD]/40 py-3.5 pl-11 pr-4 text-sm text-[#183A37] placeholder:text-[#183A37]/45 outline-none transition focus:ring-2 ${
      hasError
        ? "border-red-400 focus:border-red-400 focus:ring-red-100"
        : "border-[#183A37]/15 focus:border-[#527B50] focus:ring-[#91B879]/30"
    }`;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F0EBDD] px-4 py-8 sm:px-6 lg:py-12">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#91B879]/25 blur-3xl sm:h-80 sm:w-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#D7795B]/15 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative z-10 w-full max-w-md">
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

        {/* Login card */}
        <section className="rounded-3xl border border-[#183A37]/10 bg-white/90 p-6 shadow-[0_20px_60px_-20px_rgba(24,58,55,0.22)] backdrop-blur-sm sm:p-8 md:p-9">
          <header className="mb-8 text-center">
            <span className="mb-4 inline-flex items-center rounded-full border border-[#91B879]/40 bg-[#91B879]/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#183A37]">
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <h1 className="text-2xl font-bold tracking-tight text-[#183A37] sm:text-3xl">
              Welcome Back
            </h1>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#183A37]/65">
              Sign in to continue your career journey with HARRY AI.
            </p>
          </header>

          <form onSubmit={formHandling} noValidate className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#183A37]"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#527B50]"
                />

                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={inputHandler}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  maxLength={254}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass(Boolean(errors.email))}
                />
              </div>

              {errors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-[#183A37]"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#527B50]"
                />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={inputHandler}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  minLength={6}
                  maxLength={72}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className={`${inputClass(Boolean(errors.password))} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#527B50] transition hover:bg-[#91B879]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50]"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              {errors.password && (
                <p
                  id="password-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember me */}
            <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-[#183A37]/75">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={inputHandler}
                className="h-4 w-4 cursor-pointer rounded border-[#183A37]/30 accent-[#527B50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91B879]"
              />
              Remember me
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#183A37] px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#183A37]/15 transition hover:bg-[#244D47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#527B50] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>

          {/* Register */}
          <div className="mt-7 border-t border-[#183A37]/10 pt-6 text-center">
            <p className="text-sm text-[#183A37]/65">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-[#527B50] underline-offset-4 transition hover:text-[#183A37] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91B879]"
              >
                Create Account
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

export default Login;
