import React from 'react'
import Quiz from '../../components/Quiz/Quiz'

/**
 * Foundation component for displaying content based on the selected topic.
 *
 * @param {Object} props - The component props.
 * @param {string} props.topic - The topic to display content for.
 * @returns {JSX.Element} The rendered component.
 */
const Foundation = ({topic}) => {
  return (
    <div>
      <h1>{topic}</h1>
      {/* Render content based on the selected topic */}
      
      {topic === 'How Do I Get Started?' && (
        <div>
          <h3>Introduction to Machine Learning</h3>
          <p>
            Machine learning is a branch of artificial intelligence that enables computers to learn from data and 
            make decisions or predictions without being explicitly programmed. It has applications across various 
            domains, including healthcare, finance, and marketing.
          </p>
          <ul>
            <li>Start with Python basics and comfortable notebook use.</li>
            <li>Learn the difference between training data, test data, features, and labels.</li>
            <li>Build small examples before moving into larger models.</li>
          </ul>
        </div>
      )}

      {topic === 'Step-by-Step Process' && (
        <div>
          <h3>A practical learning sequence</h3>
          <p>
            Treat each module as a short cycle: read the concept, run a small example,
            explain the output, then test your understanding with the quiz.
          </p>
          <ol>
            <li>Review the concept and write down the key terms.</li>
            <li>Run or recreate a small code example in your own environment.</li>
            <li>Compare the result with what you expected.</li>
            <li>Use the quiz result to decide whether to continue or revisit the lesson.</li>
          </ol>
        </div>
      )}

      {/* Check if the topic is 'Quiz' and render the Quiz component */}
      {topic === 'Quiz' && (
        <div className="lesson-quiz">
          <Quiz level='foundation' />
        </div>
      )}
    </div>
  )
}

export default Foundation
