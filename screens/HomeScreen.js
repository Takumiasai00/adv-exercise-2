import React from 'react';
import '../styles/HomeScreen.css';

function HomeScreen({ onStartQuiz, highestScore }) {
  return (
    <div className="home-screen">
      <div className="home-content">
        <h1 className="title">Quiz Master</h1>
        <div className="subtitle">Test Your Knowledge</div>
        
        {highestScore > 0 && (
          <div className="highest-score">
            <p>Highest Score: <strong>{highestScore}</strong></p>
          </div>
        )}
        
        <button className="start-button" onClick={onStartQuiz}>
          Start Quiz
        </button>
      </div>
    </div>
  );
}

export default HomeScreen;
