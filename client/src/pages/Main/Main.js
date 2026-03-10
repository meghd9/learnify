import React from 'react'; // Importing React library
import './style.css'; // Importing the CSS stylesheet for styling

/**
 * Main functional component that renders the main content of the page.
 *
 * This component displays a banner or introductory text encouraging users to explore machine learning.
 * It uses a `div` with specific class names for styling, as defined in the imported CSS file.
 *
 * @returns {JSX.Element} The rendered JSX for the Main component.
 */
const Main = () => {
  return (
    <div className='main'>
      <div className='main-grid'>
        <div className='main-copy'>
          <span className='main-kicker'>Self-directed machine learning</span>
          <h1>Explore the world of machine learning.</h1>
          <p className='flag-text'>
            A clearer path from foundations to advanced concepts, with guided modules, quizzes, progress tracking, and goal-setting in one place.
          </p>
        </div>
        <div className='main-highlight'>
          <div className='main-metric'>
            <span>Structured path</span>
            <strong>4</strong>
            <p>learning stages from foundation to advanced topics</p>
          </div>
          <div className='main-metric'>
            <span>Built-in workflow</span>
            <strong>Goals</strong>
            <p>assessment, study goals, and certificate tracking</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main; // Exporting the Main component for use in other parts of the application
