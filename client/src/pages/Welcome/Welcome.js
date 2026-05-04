import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";
import FlagRoundedIcon from "@mui/icons-material/FlagRounded";
import PlayLessonRoundedIcon from "@mui/icons-material/PlayLessonRounded";
import "./style.css";

const Welcome = () => {
  const navigate = useNavigate();
  const handleNavigation = (path) => navigate(path);

  const actions = [
    {
      title: "Continue course",
      copy: "Open the module library and keep moving through the ML path.",
      button: "Start learning",
      path: "/content",
      primary: true,
      icon: PlayLessonRoundedIcon,
    },
    {
      title: "Check readiness",
      copy: "Take a quick assessment before choosing a module.",
      button: "Assess learning",
      path: "/assessment-quiz",
      icon: ChecklistRoundedIcon,
    },
    {
      title: "Plan your week",
      copy: "Create learning goals and keep the next milestone visible.",
      button: "Set goals",
      path: "/goal",
      icon: FlagRoundedIcon,
    },
  ];

  return (
    <div className="welcome">
      <div className="welcome-panel">
        <div className="welcome-header">
          <div>
            <h1>Deploy lessons across your learning journey</h1>
            <p className="text-intro">
              Most learning paths lose momentum between reading, practice, and
              review. Learnify keeps each next step close.
            </p>
          </div>
          <div className="welcome-demo" aria-hidden="true">
            <div className="demo-bubble demo-bubble-large">
              What should I focus on next?
            </div>
            <div className="demo-bubble demo-bubble-small">
              Start with the readiness check.
            </div>
            <div className="demo-input">
              <span>Ask Learnify...</span>
              <strong>↑</strong>
            </div>
          </div>
        </div>

        <div className="welcome-actions">
          {actions.map((action) => (
            <article className={`welcome-action ${action.primary ? "is-primary" : ""}`} key={action.title}>
              <div className="welcome-action-icon">
                <action.icon />
              </div>
              <div className="welcome-action-copy">
                <h2>{action.title}</h2>
                <p>{action.copy}</p>
              </div>
              <Button
                type="button"
                text={action.button}
                onClick={() => handleNavigation(action.path)}
                variant={action.primary ? "primary" : "secondary"}
                iconPosition="right"
              />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Welcome;
