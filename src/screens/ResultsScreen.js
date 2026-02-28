import React from 'react';
import { questions } from '../questions';
import '../styles/ResultsScreen.css';

function ResultsScreen({ currentScore, highestScore, onReturnHome }) {
  const totalQuestions = questions.length;
  const percentage = ((currentScore / totalQuestions) * 100).toFixed(1);
  const isNewHighScore = currentScore === highestScore && currentScore > 0;

  let performanceMessage = '';
  if (percentage >= 90) {
    performanceMessage = 'Outstanding! 🌟';
  } else if (percentage >= 75) {
    performanceMessage = 'Great Job! 👏';
  } else if (percentage >= 60) {
    performanceMessage = 'Good Effort! 👍';
  } else if (percentage >= 50) {
    performanceMessage = 'Keep Practicing! 💪';
  } else {
    performanceMessage = 'Try Again! 📚';
  }

  return (
    <div className="results-screen">
      <div className="results-content">
        <h1 className="results-title">Quiz Complete!</h1>

        {isNewHighScore && <div className="new-high-score">🎉 NEW HIGH SCORE! 🎉</div>}

        <div className="performance-message">{performanceMessage}</div>

        <div className="scores-container">
          <div className="score-box current-score">
            <div className="score-label">Current Attempt</div>
            <div className="score-value">
              <span className="score-number">{currentScore}</span>
              <span className="score-total">/{totalQuestions}</span>
            </div>
            <div className="score-percentage">{percentage}%</div>
          </div>

          <div className="score-box highest-score">
            <div className="score-label">Highest Score</div>
            <div className="score-value">
              <span className="score-number">{highestScore}</span>
              <span className="score-total">/{totalQuestions}</span>
            </div>
            <div className="score-percentage">{((highestScore / totalQuestions) * 100).toFixed(1)}%</div>
          </div>
        </div>

        <button className="home-button" onClick={onReturnHome}>
          Try Again
        </button>
      </div>
    </div>
  );
}

export default ResultsScreen;
