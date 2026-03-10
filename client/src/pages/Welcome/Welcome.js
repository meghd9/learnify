import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import "./style.css";

/**
 * The `Welcome` component renders a welcome message and navigation buttons
 * for the course. It allows users to navigate to different sections of the
 * application such as starting the course, taking an assessment quiz, or
 * setting learning goals.
 * 
 * @component
 */
const Welcome = () => {
  // Hook for programmatic navigation
  const navigate = useNavigate();

  /**
   * Handles navigation to different paths.
   * 
   * @param {string} path - The path to navigate to.
   */
  const handleNavigation = (path) => {
    navigate(path); // Navigate to the specified path
  };

  return (
    <div className="welcome">
      <div className="welcome-panel">
        <span className="welcome-kicker">Ready to learn</span>
        <h1>Welcome to the course.</h1>
        <p className="text-intro">
          Take an assessment readiness quiz, set learning goals or start the course right away
        </p>
        <div className="btn-container">
          <Button
            type="button"
            text="Start learning"
            onClick={() => handleNavigation('/content')} // Navigate to the content page
          />
          <Button
            type="button"
            text="Assess learning"
            onClick={() => handleNavigation('/assessment-quiz')} // Navigate to the assessment quiz page
          />
          <Button
            type="button"
            text="Set goals"
            onClick={() => handleNavigation('/goal')} // Navigate to the goals page
          />
        </div>
      </div>
    </div>
  );
};

export default Welcome;
