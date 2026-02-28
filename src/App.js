import React, { useState, useEffect } from 'react';
import './App.css';
import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';
import ResultsScreen from './screens/ResultsScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [currentScore, setCurrentScore] = useState(0);
  const [highestScore, setHighestScore] = useState(0);

  useEffect(() => {
    // Load highest score from localStorage
    const savedScore = localStorage.getItem('highestScore');
    if (savedScore) {
      setHighestScore(parseInt(savedScore));
    }
  }, []);

  const handleStartQuiz = () => {
    setCurrentScore(0);
    setCurrentScreen('quiz');
  };

  const handleQuizComplete = (finalScore) => {
    setCurrentScore(finalScore);
    
    // Update highest score if current score is higher
    if (finalScore > highestScore) {
      setHighestScore(finalScore);
      localStorage.setItem('highestScore', finalScore);
    }
    
    setCurrentScreen('results');
  };

  const handleReturnHome = () => {
    setCurrentScreen('home');
  };

  return (
    <div className="app-container">
      {currentScreen === 'home' && <HomeScreen onStartQuiz={handleStartQuiz} highestScore={highestScore} />}
      {currentScreen === 'quiz' && <QuizScreen onQuizComplete={handleQuizComplete} onReturnHome={handleReturnHome} />}
      {currentScreen === 'results' && (
        <ResultsScreen
          currentScore={currentScore}
          highestScore={highestScore}
          onReturnHome={handleReturnHome}
        />
      )}
    </div>
  );
}

export default App;
