import React, { useState } from "react";
import "./style.css";
import Foundation from "../../ContentPage/Foundation/Foundation";
import Beginner from "../../ContentPage/Beginner/Beginner";
import Intermediate from "../../ContentPage/Intermediate/Intermediate";
import Advance from "../../ContentPage/Advance/Advance";
import Progress from "../../components/Progress/Progress";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import EmojiObjectsRoundedIcon from "@mui/icons-material/EmojiObjectsRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import DataObjectRoundedIcon from "@mui/icons-material/DataObjectRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";

/**
 * Content Component
 * 
 * This component renders the content page that allows users to select topics
 * and sub-topics, view the content for the selected sub-topic, and track their 
 * progress. Users can navigate to the certificate page by clicking on the 
 * button in the progress section.
 * 
 * @component
 */

const Content = () => {
  const modules = [
    {
      id: "foundation",
      label: "Foundation",
      description: "First steps, learning flow, and a quick knowledge check.",
      topics: ["How Do I Get Started?", "Step-by-Step Process", "Quiz"],
      number: "01",
      icon: EmojiObjectsRoundedIcon,
    },
    {
      id: "beginner",
      label: "Beginner",
      description: "Core Python skills and the main machine learning concepts.",
      topics: ["Python Skills", "Understand ML Algorithms", "Quiz"],
      number: "02",
      icon: CodeRoundedIcon,
    },
    {
      id: "intermediate",
      label: "Intermediate",
      description: "Move from theory into implementation and algorithm design.",
      topics: ["Code ML Algorithms", "Quiz"],
      number: "03",
      icon: DataObjectRoundedIcon,
    },
    {
      id: "advance",
      label: "Advance",
      description: "Explore applied tracks like NLP and computer vision.",
      topics: ["Natural Language (Text)", "Computer Vision", "Quiz"],
      number: "04",
      icon: AutoAwesomeRoundedIcon,
    },
  ];

  // State to track the currently active topic, initially set to null.
  const [activeTopic, setActiveTopic] = useState(null);
  
  // State to store the selected content paragraph for display, initially empty.
  const [contentParagraph, setContentParagraph] = useState("");
  
  // Hook to programmatically navigate to different routes.
  const navigate = useNavigate();

  /**
   * Toggle the visibility of sub-topics for a given topic.
   * 
   * This function handles the logic of activating or deactivating a topic when
   * a user clicks on it. If the clicked topic is already active, it will be deactivated.
   * Otherwise, it will activate the clicked topic and deactivate any previously active topic.
   * 
   * @param {string} topic - The topic to toggle.
   */

  // Function to toggle the active topic
  const toggleTopic = (topic) => {
    // Clear the displayed content when switching topics to ensure only relevant content is shown.
    setContentParagraph("");
    
    // Toggle the active topic. If the same topic is clicked, it will deactivate.
    setActiveTopic(activeTopic === topic ? null : topic);
  };

  /**
   * Display content for the selected sub-topic.
   * 
   * This function updates the content paragraph with the content corresponding
   * to the selected sub-topic, which will be displayed in the right section of the page.
   * 
   * @param {string} content - The content paragraph to display.
   */
  const displayContent = (content) => {
    // Update the state with the selected content to be displayed.
    setContentParagraph(content);
  };

  return (
    <div className="content">
      {/* Left section with topics and progress */}
      <div id="c1">
        <div className="content-sidebar-header">
          <h1>Choose a learning track</h1>
          <p className="content-sidebar-copy">
            Open a module, pick a lesson, and continue where you left off.
          </p>
        </div>
        <div className="sub-topic">
          <ul>
            {modules.map((module) => {
              const Icon = module.icon;
              return (
              <li
                key={module.id}
                className={`topic-card ${
                  activeTopic === module.id ? "topic-card-active" : ""
                }`}
              >
                <button
                  type="button"
                  className="topic-header"
                  onClick={() => toggleTopic(module.id)}
                  aria-expanded={activeTopic === module.id}
                >
                  <span className="topic-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <span>{module.label}</span>
                  </div>
                  <strong>{module.topics.length} items</strong>
                </button>
                <p className="topic-description">{module.description}</p>
                {activeTopic === module.id && (
                  <ul>
                    {module.topics.map((topic) => (
                      <li key={topic}>
                        <button
                          type="button"
                          className={
                            contentParagraph === topic ? "subtopic-active" : ""
                          }
                          onClick={() => displayContent(topic)}
                        >
                          {topic}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              );
            })}
          </ul>
        </div>
        
        {/* Progress section with a download button leading to the certificate page */}
        <div className="progress">
          <div className="progress-heading">
            <WorkspacePremiumRoundedIcon />
            <span>Course progress</span>
          </div>
          <Progress />
          <div className="download-button">
            <Button
              type="button"
              text="Certificate"
              onClick={() => navigate("/certificate")}
              icon={WorkspacePremiumRoundedIcon}
            />
          </div>
        </div>
      </div>

      {/* Right section to display content based on the active topic */}
      <div id="c2">
        {activeTopic === null ? (
          <div className="start-journey">
            <div className="start-journey-panel">
              <h1>Start learning</h1>
              <h2>Pick a module on the left to open curated study material.</h2>
            </div>
          </div>
        ) : (
          <div className="lesson-shell">
            <div className="lesson-shell-header">
              <div>
                <h2>{contentParagraph || "Select a lesson"}</h2>
              </div>
            </div>
            {!contentParagraph ? (
              <div className="lesson-empty">
                <h3>Select a lesson from the module list.</h3>
                <p>The lesson content will appear here once you choose an item.</p>
              </div>
            ) : (
              <>
                {activeTopic === "foundation" && <Foundation topic={contentParagraph} />}
                {activeTopic === "beginner" && <Beginner topic={contentParagraph} />}
                {activeTopic === "intermediate" && <Intermediate topic={contentParagraph} />}
                {activeTopic === "advance" && <Advance topic={contentParagraph} />}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Content;
