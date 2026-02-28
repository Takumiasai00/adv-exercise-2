# Quiz Master App

A React-based quiz application with an interactive interface, score tracking, and results display.

## Features

✨ **Home Screen**
- Welcome screen with "Start Quiz" button
- Displays the highest score achieved

📝 **Quiz Screen**
- One question displayed at a time
- Multiple choice answers (A, B, C, D)
- Previous and Next buttons for navigation
- Progress bar showing quiz completion
- Real-time score tracking
- Immediate feedback (correct/incorrect) after selecting answer
- Quit button to exit the quiz

🏆 **Results Screen**
- Displays current attempt score
- Shows highest score achieved
- Performance rating based on percentage
- Option to retake the quiz

## Installation

1. Navigate to the project directory:
```bash
cd "c:\Users\Admin\Desktop\Adv exercise 2"
```

2. Install dependencies:
```bash
npm install
```

## Running the App

Start the development server:
```bash
npm start
```

The app will automatically open in your default browser at `http://localhost:3000`

## Project Structure

```
├── App.js                      # Main app component with state management
├── App.css                     # App styling
├── index.js                    # React entry point
├── index.css                   # Global styles
├── questions.js                # Quiz questions data
├── public/
│   └── index.html             # HTML template
├── screens/
│   ├── HomeScreen.js          # Home screen component
│   ├── QuizScreen.js          # Quiz screen component
│   └── ResultsScreen.js       # Results screen component
└── styles/
    ├── HomeScreen.css         # Home screen styles
    ├── QuizScreen.css         # Quiz screen styles
    └── ResultsScreen.css      # Results screen styles
```

## How to Use the App

1. **Home Screen**: Click the "Start Quiz" button to begin
2. **Quiz Screen**: 
   - Read the question and select an answer by clicking on it
   - See immediate feedback whether your answer was correct or incorrect
   - Use Previous/Next buttons to navigate between questions
   - Click Finish to complete the quiz
3. **Results Screen**: View your score and compare with your highest score

## Customizing Questions

To add or modify questions, edit the `questions.js` file. Each question object should have:
- `question`: The question text
- `answers`: An array of 4 answer options
- `correctAnswer`: The index (0-3) of the correct answer

Example:
```javascript
{
  question: "Example question?",
  answers: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: 0
}
```

## Technologies Used

- React 18
- CSS3
- LocalStorage for high score persistence

## Score Tracking

- Scores are automatically saved to the browser's localStorage
- The highest score persists even after closing the browser
- Each new quiz attempt shows both current and highest scores

Enjoy the Quiz Master App! 🎓
