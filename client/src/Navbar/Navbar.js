import React from "react";
import "./style.css";
import { NavLink, useNavigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";

const Navbar = () => {
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();

  const handleHomePage = () => {
    navigate(loggedIn ? "/welcome" : "/");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const primaryLinks = loggedIn
    ? [
        { label: "Dashboard", path: "/welcome" },
        { label: "Lessons", path: "/content" },
        { label: "Goals", path: "/goal" },
        { label: "Assessment", path: "/assessment-quiz" },
      ]
    : [
        { label: "Home", path: "/" },
        { label: "About", path: "/about" },
      ];

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <button className="brand-button" type="button" onClick={handleHomePage}>
          <span className="brand-mark" aria-hidden="true">
            <MenuRoundedIcon />
          </span>
          <span className="brand-name">learnify</span>
        </button>

        <nav className="primary-nav" aria-label="Primary navigation">
          {primaryLinks.map((link) => (
            <NavLink
              className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
              key={link.path}
              to={link.path}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          {loggedIn ? (
            <button className="nav-text-button" type="button" onClick={handleLogout}>
              Log out
            </button>
          ) : (
            <>
              <button className="nav-text-button" type="button" onClick={handleLogin}>
                Sign in
              </button>
              <button className="nav-pill-button" type="button" onClick={handleRegister}>
                Get started
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
