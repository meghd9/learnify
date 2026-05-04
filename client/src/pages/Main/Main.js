import React from "react";
import "./style.css";

const Main = () => {
  return (
    <div className='main'>
      <section className='main-hero'>
        <div className='main-copy'>
          <h1>A dedicated guide for every learner</h1>
          <p className='flag-text'>
            Self-directed machine learning lessons, readiness checks, and goals
            running together in one calm workspace.
          </p>
        </div>
        <div className='main-ribbon' aria-hidden='true' />
      </section>
    </div>
  );
};

export default Main;
