import React from "react";
import { Link } from "react-router-dom";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { isAuthenticated } from "../utils/auth";
import "./style.css";

const Footer = () => {
  const loggedIn = isAuthenticated();
  const productLinks = loggedIn
    ? [
        { label: "Dashboard", path: "/welcome" },
        { label: "Lessons", path: "/content" },
        { label: "Goals", path: "/goal" },
        { label: "Assessment", path: "/assessment-quiz" },
      ]
    : [
        { label: "Home", path: "/" },
        { label: "About", path: "/about" },
        { label: "Sign in", path: "/login" },
        { label: "Get started", path: "/register" },
      ];
  const resourceLinks = loggedIn
    ? [
        { label: "Certificate", path: "/certificate" },
        { label: "Learning goals", path: "/goal" },
        { label: "Readiness quiz", path: "/assessment-quiz" },
      ]
    : [
        { label: "About Learnify", path: "/about" },
        { label: "Learning goals", path: "/goal" },
        { label: "Create account", path: "/register" },
      ];
  const legalLinks = [
    { label: "Privacy", path: "/privacy" },
    { label: "Terms", path: "/terms" },
    { label: "Cookies", path: "/cookies" },
    { label: "Accessibility", path: "/accessibility" },
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <span className="footer-brand-mark" aria-hidden="true">
              <MenuRoundedIcon />
            </span>
            <div>
              <span className="footer-brand-name">learnify</span>
              <p>
                A calm workspace for machine learning lessons, readiness checks,
                goals, and certificates.
              </p>
            </div>
          </div>

          <div className="footer-columns">
            <nav className="footer-column" aria-label="Product links">
              <h2>Product</h2>
              {productLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <nav className="footer-column" aria-label="Resource links">
              <h2>Resources</h2>
              {resourceLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <nav className="footer-column" aria-label="Legal links">
              <h2>Legal</h2>
              {legalLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="footer-column">
              <h2>Contact</h2>
              <a href="mailto:support@learnify.app">support@learnify.app</a>
              <a href="mailto:privacy@learnify.app">privacy@learnify.app</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Learnify. All rights reserved.</p>
          <div className="footer-legal-row" aria-label="Legal shortcuts">
            {legalLinks.slice(0, 3).map((link) => (
              <Link key={link.path} to={link.path}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
