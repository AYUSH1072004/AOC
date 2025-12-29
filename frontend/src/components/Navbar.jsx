import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaChevronDown, FaSun, FaMoon } from "react-icons/fa";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [eventOpen, setEventOpen] = useState(false);

  const goTo = (path) => {
    setEventOpen(false);
    navigate(path);
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-gray-200/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-50">
      {/* LOGO */}
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">
        MyApp
      </h1>

      {/* CENTER LINKS */}
      <div className="flex items-center gap-6">
        {/* HOME */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive
                ? "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
            }`
          }
        >
          Home
        </NavLink>

        {/* EVENTS DROPDOWN */}
        <div className="relative">
          <button
            onClick={() => setEventOpen(!eventOpen)}
            className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
          >
            Events <FaChevronDown className="text-xs opacity-70" />
          </button>

          {eventOpen && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
              <button
                onClick={() => goTo("/events")}
                className="w-full text-left px-5 py-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                All Events
              </button>
              <button
                onClick={() => goTo("/events?type=upcoming")}
                className="w-full text-left px-5 py-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Upcoming
              </button>
              <button
                onClick={() => goTo("/events?type=recent")}
                className="w-full text-left px-5 py-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Recent
              </button>
              <button
                onClick={() => goTo("/events?type=past")}
                className="w-full text-left px-5 py-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Past
              </button>
            </div>
          )}
        </div>

        {/* ANNOUNCEMENTS */}
        <NavLink
          to="/announcements"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive
                ? "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
            }`
          }
        >
          Announcements
        </NavLink>

        {/* MEMBERS – NEW LINK */}
        <NavLink
          to="/members"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive
                ? "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
            }`
          }
        >
          Members
        </NavLink>
        <NavLink
          to="/register"
          className={({ isActive }) =>
            `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive
                ? "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
            }`
          }
        >
          Register
        </NavLink>
      </div>

      {/* THEME TOGGLE */}
      <button
        onClick={toggleTheme}
        className="p-2 rounded-full bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors"
        aria-label="Toggle theme"
      >
        {theme === "light" ? (
          <FaMoon className="text-gray-800" />
        ) : (
          <FaSun className="text-yellow-400" />
        )}
      </button>
    </nav>
  );
}
