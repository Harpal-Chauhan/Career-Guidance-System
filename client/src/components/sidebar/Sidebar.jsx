import React from "react";
import {
  BrainCircuit,
  Target,
  Compass,
  BarChart3,
  Map,
  UserRound,
  LogOut,
  X,
  ChevronRight,
  LayoutDashboard,
  Leaf,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/thunk/userThunk";
import { logoutUser } from "../../redux/slice/userSlice";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      name: "Assessment",
      icon: Target,
      path: "/assessment",
    },
    {
      name: "Career Explorer",
      icon: Compass,
      path: "/career",
    },
    {
      name: "Skill Analysis",
      icon: BarChart3,
      path: "/skills",
    },
    {
      name: "Learning Roadmap",
      icon: Map,
      path: "/roadmap",
    },
    {
      name: "AI Guidance",
      icon: BrainCircuit,
      path: "/ai-guidance",
    },
  ];

  const accountItems = [
    {
      name: "Profile",
      icon: UserRound,
      path: "/profile",
    },
  ];

  const handleNavigation = (path) => {
    setSidebarOpen(false);

    if (location.pathname !== path) {
      navigate(path);
    }
  };

  const handleLogout = async () => {
    setSidebarOpen(false);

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

  const isActive = (path) =>
    location.pathname === path ||
    (path !== "/dashboard" && location.pathname.startsWith(`${path}/`));

  const renderMenu = (items) =>
    items.map((item) => {
      const active = isActive(item.path);
      const Icon = item.icon;

      return (
        <button
          key={item.path}
          type="button"
          onClick={() => handleNavigation(item.path)}
          aria-current={active ? "page" : undefined}
          className={`
            group relative flex w-full items-center gap-3
            rounded-xl px-3 py-3 text-left text-sm
            transition-all duration-200
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-[#91B879]
            ${
              active
                ? "bg-[#183A37] text-[#F0EBDD] shadow-md shadow-[#183A37]/15"
                : "text-[#52645D] hover:bg-[#E9EFE5] hover:text-[#183A37]"
            }
          `}
        >
          <span
            className={`
              flex h-9 w-9 shrink-0 items-center justify-center
              rounded-lg transition-colors
              ${
                active
                  ? "bg-white/10 text-[#B9D49E]"
                  : "bg-[#F2F4ED] text-[#527B50] group-hover:bg-white"
              }
            `}
          >
            <Icon size={19} strokeWidth={1.9} />
          </span>

          <span className="min-w-0 flex-1 truncate font-medium">
            {item.name}
          </span>

          {active && (
            <ChevronRight size={17} className="shrink-0 text-[#B9D49E]" />
          )}
        </button>
      );
    });

  return (
    <>
      {/* Mobile overlay */}
      <div
        aria-hidden="true"
        onClick={() => setSidebarOpen(false)}
        className={`
          fixed inset-0 z-40 bg-[#102824]/55 backdrop-blur-sm
          transition-opacity duration-300 lg:hidden
          ${
            sidebarOpen
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          }
        `}
      />

      {/* Sidebar */}
      <aside
        id="app-sidebar"
        aria-label="Main navigation"
        className={`
          fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[280px]
          max-w-[85vw] flex-col overflow-hidden
          border-r border-[#DCE5D6] bg-[#FBFCF8]
          shadow-2xl shadow-[#183A37]/10
          transition-transform duration-300 ease-in-out
          lg:w-64 lg:translate-x-0 lg:shadow-none
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Brand */}
        <div className="flex min-h-[88px] shrink-0 items-center justify-between border-b border-[#E4E9DE] px-5">
          <button
            type="button"
            onClick={() => handleNavigation("/dashboard")}
            className="flex min-w-0 items-center gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91B879]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#183A37] text-[#D5E5BE] shadow-lg shadow-[#183A37]/15">
              <Leaf size={25} strokeWidth={1.8} />
            </span>

            <span className="min-w-0">
              <span className="block truncate text-lg font-extrabold tracking-tight text-[#183A37]">
                CareerAI
              </span>
              <span className="mt-0.5 block truncate text-[10px] font-bold uppercase tracking-[0.17em] text-[#64805D]">
                Forest Intelligence
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#607168] transition hover:bg-[#E9EFE5] hover:text-[#183A37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#91B879] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto overscroll-contain px-4 py-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#89978A]">
            Workspace
          </p>

          <div className="space-y-1.5">{renderMenu(menuItems)}</div>

          <div className="my-6 border-t border-[#E4E9DE]" />

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#89978A]">
            Account
          </p>

          <div className="space-y-1.5">{renderMenu(accountItems)}</div>

          {/* Small encouragement card */}
          <div className="mt-8 rounded-2xl border border-[#DCE5D6] bg-[#F0EBDD] p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#527B50]">
              <Leaf size={19} />
            </div>

            <p className="text-sm font-bold text-[#183A37]">Grow your future</p>

            <p className="mt-1 text-xs leading-5 text-[#607168]">
              Small steps today create stronger career opportunities tomorrow.
            </p>
          </div>
        </nav>

        {/* User section */}
        <div className="shrink-0 border-t border-[#E4E9DE] bg-white/80 p-4">
          <div className="flex items-center gap-3 rounded-2xl border border-[#E4E9DE] bg-[#F7F8F2] p-3">
            {user?.profileImage ? (
              <img
                src={user.profileImage}
                alt="Profile"
                className="h-10 w-10 shrink-0 rounded-xl border border-[#DCE5D6] object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#183A37] text-sm font-bold text-[#F0EBDD]">
                {user?.fullName?.charAt(0)?.toUpperCase() || "S"}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[#183A37]">
                {user?.fullName || "Student"}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#71816F]">
                Career Explorer
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#7D8A7D] transition hover:bg-[#FBEAE4] hover:text-[#B9573D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D7795B]"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
