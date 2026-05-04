import React from "react";
import "./style.css";

const About = () => {
  const pillars = [
    {
      title: "Guided self-study",
      copy:
        "Learnify keeps the course path structured without taking control away from the learner.",
    },
    {
      title: "Progress that stays visible",
      copy:
        "Lessons, goals, quiz results, and certificate progress stay connected in one workspace.",
    },
    {
      title: "Practical machine learning",
      copy:
        "The course moves from foundations into applied topics with checkpoints along the way.",
    },
  ];

  return (
    <section className="about-page">
      <div className="about-hero">
        <h1>Built for focused machine learning progress.</h1>
        <p>
          Learnify helps learners move through machine learning material with a
          clear path, saved goals, readiness checks, and course progress in one
          place.
        </p>
      </div>

      <div className="about-grid">
        {pillars.map((pillar) => (
          <article className="about-card" key={pillar.title}>
            <h2>{pillar.title}</h2>
            <p>{pillar.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default About;
