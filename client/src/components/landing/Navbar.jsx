import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BrainCircuit,
  ArrowRight,
  User,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/thunk/userThunk";
import { logoutUser } from "../../redux/slice/userSlice";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  const isPublicPage = ["/", "/login", "/register"].includes(location.pathname);

  useEffect(() => {
    setShowMenu(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!showMenu) return undefined;

    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setShowMenu(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowMenu(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showMenu]);

  const handleLogout = async () => {
    setShowMenu(false);

    try {
      await dispatch(logout()).unwrap();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      dispatch(logoutUser());
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    }
  };

  const goTo = (path) => {
    setShowMenu(false);
    navigate(path);
  };

  const initials = user?.fullName?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <header
      className="
        fixed inset-x-0 top-0 z-50
        border-b border-[#183A37]/10
        bg-[#F0EBDD]/95
        shadow-[0_4px_24px_rgba(24,58,55,0.06)]
        backdrop-blur-xl
        supports-[backdrop-filter]:bg-[#F0EBDD]/85
      "
    >
      <div
        className="
          mx-auto flex h-[68px] max-w-7xl
          items-center justify-between gap-3
          px-4 sm:h-[74px] sm:px-6 lg:px-8
        "
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => goTo("/")}
          aria-label="Harry AI home"
          className="
            group flex min-w-0 items-center gap-2.5
            rounded-xl text-left
            outline-none focus-visible:ring-2
            focus-visible:ring-[#6F9D83]
            focus-visible:ring-offset-2
          "
        >
          <span
            className="
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-xl bg-[#183A37] text-[#F0EBDD]
              shadow-sm transition-transform duration-200
              group-hover:-translate-y-0.5
              sm:h-11 sm:w-11
            "
          >
            <BrainCircuit size={22} aria-hidden="true" />
          </span>

          <span className="flex min-w-0 flex-col">
            <span className="flex items-center leading-none">
              <span className="text-lg font-extrabold tracking-tight text-[#183A37] sm:text-2xl">
                HARRY
              </span>
              <span className="text-lg font-extrabold tracking-tight text-[#6F9D83] sm:text-2xl">
                AI
              </span>
            </span>

            <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.15em] text-[#183A37]/60 sm:text-[10px] sm:tracking-[0.18em]">
              Career Guidance
            </span>
          </span>
        </button>

        {/* Right side */}
        <div className="flex shrink-0 items-center">
          {isPublicPage ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/login")}
              className="
                inline-flex min-h-10 items-center justify-center gap-2
                rounded-xl bg-[#183A37] px-3.5 py-2.5
                text-xs font-semibold text-white
                shadow-sm transition-colors
                hover:bg-[#28534B]
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[#6F9D83]
                focus-visible:ring-offset-2
                sm:px-5 sm:text-sm
              "
            >
              <span>Get Started</span>
              <ArrowRight size={16} aria-hidden="true" />
            </motion.button>
          ) : (
            <div ref={menuRef} className="relative">
              {/* User menu button */}
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={showMenu}
                aria-label="Open account menu"
                onClick={() => setShowMenu((current) => !current)}
                className="
                  flex min-h-11 items-center gap-2
                  rounded-xl border border-[#183A37]/15
                  bg-white/80 p-1.5 transition-colors
                  hover:border-[#6F9D83]
                  hover:bg-white
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-[#6F9D83]
                  sm:gap-3 sm:px-2
                "
              >
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#183A37] text-sm font-bold text-white sm:h-9 sm:w-9">
                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#6F9D83]" />
                </span>

                <span className="hidden max-w-[130px] text-left sm:block">
                  <span className="block truncate text-sm font-semibold text-[#183A37]">
                    {user?.fullName || "User"}
                  </span>
                  <span className="block text-[11px] text-[#183A37]/60">
                    My Account
                  </span>
                </span>

                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`mr-1 text-[#183A37]/60 transition-transform duration-200 ${
                    showMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown */}
              <AnimatePresence>
                {showMenu && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="
                      absolute right-0 mt-3
                      w-[min(260px,calc(100vw-2rem))]
                      overflow-hidden rounded-2xl
                      border border-[#183A37]/10
                      bg-[#F0EBDD] shadow-xl
                      shadow-[#183A37]/15
                    "
                  >
                    <div className="border-b border-[#183A37]/10 bg-white/50 px-4 py-3">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#183A37]/55">
                        Signed in as
                      </p>
                      <p className="truncate text-sm font-semibold text-[#183A37]">
                        {user?.email || user?.fullName || "User Account"}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => goTo("/profile")}
                      className="
                        flex min-h-12 w-full items-center gap-3
                        px-4 py-3 text-left text-sm font-medium
                        text-[#183A37] transition-colors
                        hover:bg-[#91B879]/25
                        focus-visible:outline-none
                        focus-visible:bg-[#91B879]/25
                      "
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#183A37]/8">
                        <User size={17} aria-hidden="true" />
                      </span>
                      <span>Profile</span>
                    </button>

                    <div className="mx-4 border-t border-[#183A37]/10" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleLogout}
                      className="
                        flex min-h-12 w-full items-center gap-3
                        px-4 py-3 text-left text-sm font-semibold
                        text-[#A33E32] transition-colors
                        hover:bg-[#D7795B]/10
                        focus-visible:outline-none
                        focus-visible:bg-[#D7795B]/10
                      "
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D7795B]/15">
                        <LogOut size={17} aria-hidden="true" />
                      </span>
                      <span>Logout</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
