
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">

      {/* Logo */}
      <NavLink to="/" className="navbar-logo">
        <svg
          className="navbar-globe"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2"/>
          <ellipse cx="24" cy="24" rx="9" ry="20" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M5 24H43M9 14H39M9 34H39" stroke="currentColor" strokeWidth="1.6"/>
        </svg>

        <span>Langolearning</span>
      </NavLink>

      {/* Navigation */}
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) =>
          `nav-link ${isActive ? "active" : ""}`
        }>
          Home
        </NavLink>

        <a href="#course" className="nav-link">
          Course
        </a>

        <NavLink to="/about" className={({ isActive }) =>
          `nav-link ${isActive ? "active" : ""}`
        }>
          About
        </NavLink>

        <NavLink to="/login" className={({ isActive }) =>
          `nav-link ${isActive ? "active" : ""}`
        }>
          Login
        </NavLink>
      </div>

      {/* Theme Toggle */}
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        title="Toggle theme"
      >
        {theme === "light" ? (
          <>
            <span>☀</span>
            <span className="toggle-track">
              <span className="toggle-thumb" />
            </span>
            <span>☾</span>
          </>
        ) : (
          <>
            <span>☀</span>
            <span className="toggle-track">
              <span className="toggle-thumb" />
            </span>
            <span>☾</span>
          </>
        )}
      </button>

    </nav>
  );
}

export default Navbar;
