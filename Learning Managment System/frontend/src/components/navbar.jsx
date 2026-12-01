import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">
        🌍 Langolearning
      </NavLink>

      <div className="navbar-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `nav-link ${isActive ? "active" : ""}`
          }
        >
          Home
        </NavLink>

        <a href="#course" className="nav-link">
          Course
        </a>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `nav-link ${isActive ? "active" : ""}`
          }
        >
          About
        </NavLink>

        <NavLink
          to="/login"
          className={({ isActive }) =>
            `nav-link ${isActive ? "active" : ""}`
          }
        >
          Login
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;