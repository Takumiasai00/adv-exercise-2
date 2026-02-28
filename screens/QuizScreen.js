import React, { useState } from 'react';
import { questions } from '../questions';
import '../styles/QuizScreen.css';

function QuizScreen({ onQuizComplete, onReturnHome }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [answered, setAnswered] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  
  const choicesArray = Object.entries(currentQuestion.choices).map(([key, value]) => ({
    key,
    value
  }));

  const isCheckboxQuestion = currentQuestion.type === 'checkbox';

  const handleSelectAnswer = (choiceKey) => {
    if (isCheckboxQuestion) {
      // For checkbox questions, allow multiple selections
      const currentSelected = selectedAnswers[currentQuestionIndex] || [];
      let updatedSelected;
      
      if (currentSelected.includes(choiceKey)) {
        updatedSelected = currentSelected.filter(item => item !== choiceKey);
      } else {
        updatedSelected = [...currentSelected, choiceKey];
      }
      
      setSelectedAnswers({
        ...selectedAnswers,
        [currentQuestionIndex]: updatedSelected
      });
    } else {
      // For multiple choice and true/false, only single selection
      if (!answered) {
        setSelectedAnswers({
          ...selectedAnswers,
          [currentQuestionIndex]: choiceKey
        });
        setAnswered(true);

        // Check if answer is correct and update score
        if (choiceKey === currentQuestion.answer) {
          setScore(score + 1);
        }
      }
    }
  };

  const handleSubmitCheckbox = () => {
    if (!answered) {
      const currentSelected = selectedAnswers[currentQuestionIndex] || [];
      const correctAnswers = currentQuestion.answer;
      
      // Check if all correct answers are selected and no wrong ones
      const isCorrect =
        currentSelected.length === correctAnswers.length &&
        correctAnswers.every(answer => currentSelected.includes(answer));

      if (isCorrect) {
        setScore(score + 1);
      }
      
      setAnswered(true);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswered(selectedAnswers.hasOwnProperty(currentQuestionIndex + 1));
    } else {
      // Quiz completed - calculate final score
      let finalScore = score;
      if (answered) {
        const currentSelected = selectedAnswers[currentQuestionIndex];
        if (isCheckboxQuestion) {
          const correctAnswers = currentQuestion.answer;
          const isCorrect =
            currentSelected &&
            currentSelected.length === correctAnswers.length &&
            correctAnswers.every(answer => currentSelected.includes(answer));
          if (isCorrect) finalScore += 1;
        } else {
          if (currentSelected === currentQuestion.answer) finalScore += 1;
        }
      }
      onQuizComplete(finalScore);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setAnswered(selectedAnswers.hasOwnProperty(currentQuestionIndex - 1));
    }
  };

  const handleQuit = () => {
    if (window.confirm('Are you sure you want to quit the quiz?')) {
      onReturnHome();
    }
  };

  const isAnswered = selectedAnswers.hasOwnProperty(currentQuestionIndex);
  
  const checkAnswer = () => {
    if (isCheckboxQuestion) {
      const currentSelected = selectedAnswers[currentQuestionIndex] || [];
      const correctAnswers = currentQuestion.answer;
      return (
        currentSelected.length === correctAnswers.length &&
        correctAnswers.every(answer => currentSelected.includes(answer))
      );
    } else {
      return selectedAnswers[currentQuestionIndex] === currentQuestion.answer;
    }
  };

  return (
    <div className="quiz-screen">
      <div className="quiz-header">
        <div className="quit-button-container">
          <button className="quit-button" onClick={handleQuit}>✕ Quit</button>
        </div>
        <div className="progress-container">
          <div className="progress-info">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>
        <div className="score-display">Score: {score}</div>
      </div>

      <div className="quiz-content">
        <div className="question-header">
          <h2 className="question-text">{currentQuestion.question}</h2>
          {isCheckboxQuestion && <span className="question-type">(Select all that apply)</span>}
        </div>

        <div className="answers-container">
          {choicesArray.map((choice) => (
            <button
              key={choice.key}
              className={`answer-button ${
                answered && choice.key === currentQuestion.answer ? 'correct' : ''
              } ${
                answered && selectedAnswers[currentQuestionIndex] && 
                !checkAnswer() && selectedAnswers[currentQuestionIndex].includes(choice.key) 
                ? 'incorrect' : ''
              } ${
                selectedAnswers[currentQuestionIndex] &&
                (isCheckboxQuestion 
                  ? selectedAnswers[currentQuestionIndex].includes(choice.key)
                  : selectedAnswers[currentQuestionIndex] === choice.key)
                ? 'selected' : ''
              }`}
              onClick={() => handleSelectAnswer(choice.key)}
              disabled={!isCheckboxQuestion && answered}
            >
              <span className="answer-label">{choice.key}.</span>
              <span className="answer-text">{choice.value}</span>
              {isCheckboxQuestion && selectedAnswers[currentQuestionIndex]?.includes(choice.key) && (
                <span className="checkbox-mark">✓</span>
              )}
            </button>
          ))}
        </div>

        {isCheckboxQuestion && !answered && isAnswered && (
          <button className="submit-button" onClick={handleSubmitCheckbox}>
            Submit Answer
          </button>
        )}

        {answered && (
          <div className={`feedback ${checkAnswer() ? 'correct-feedback' : 'incorrect-feedback'}`}>
            {checkAnswer() ? '✓ Correct!' : '✗ Incorrect'}
          </div>
        )}
      </div>

      <div className="quiz-footer">
        <button
          className="nav-button"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          ← Previous
        </button>

        <button
          className="nav-button next-button"
          onClick={handleNext}
          disabled={!isAnswered}
        >
          {currentQuestionIndex === totalQuestions - 1 ? 'Finish' : 'Next'} →
        </button>
      </div>
    </div>
  );
}

export default QuizScreen;
