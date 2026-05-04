import React from "react";
import "./style.css";

const legalContent = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "Learnify keeps account and learning activity data focused on running the learning workspace.",
    sections: [
      {
        heading: "Information we use",
        copy:
          "We use account details, quiz progress, goals, and certificate activity to keep your course experience available across sessions.",
      },
      {
        heading: "How it supports learning",
        copy:
          "Learning data is used to show progress, resume lessons, manage goals, and improve the reliability of the app experience.",
      },
      {
        heading: "Your choices",
        copy:
          "You can request account support, correction, or deletion by contacting privacy@learnify.app.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    intro:
      "These terms cover access to Learnify's self-directed machine learning workspace.",
    sections: [
      {
        heading: "Using Learnify",
        copy:
          "Use the app for lawful learning activity and keep your account credentials private.",
      },
      {
        heading: "Course content",
        copy:
          "Lessons, quizzes, goals, and certificates are provided for educational use and may change as the course improves.",
      },
      {
        heading: "Account access",
        copy:
          "We may limit access if an account is misused or creates security, availability, or integrity issues for the service.",
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    intro:
      "Learnify uses essential browser storage to keep the app signed in and working correctly.",
    sections: [
      {
        heading: "Essential storage",
        copy:
          "Authentication tokens and session-related data may be stored locally so protected learning pages can load after sign in.",
      },
      {
        heading: "Preferences",
        copy:
          "If preference storage is added, it will be used to remember app settings that improve your learning workflow.",
      },
      {
        heading: "Control",
        copy:
          "You can clear browser storage at any time, though doing so may sign you out or reset local preferences.",
      },
    ],
  },
  accessibility: {
    title: "Accessibility",
    intro:
      "Learnify aims to keep core learning workflows usable with clear text, keyboard access, and responsive layouts.",
    sections: [
      {
        heading: "Current approach",
        copy:
          "Navigation, forms, and course actions are designed with visible focus states, readable contrast, and responsive spacing.",
      },
      {
        heading: "Ongoing improvements",
        copy:
          "Accessibility is reviewed as new lessons, quizzes, and goal workflows are added.",
      },
      {
        heading: "Feedback",
        copy:
          "Send accessibility issues or improvement requests to support@learnify.app.",
      },
    ],
  },
};

const LegalPage = ({ type }) => {
  const content = legalContent[type] || legalContent.privacy;

  return (
    <section className="legal-page">
      <div className="legal-header">
        <h1>{content.title}</h1>
        <p>{content.intro}</p>
      </div>

      <div className="legal-sections">
        {content.sections.map((section) => (
          <article className="legal-section" key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default LegalPage;
