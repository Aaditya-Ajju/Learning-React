import React, { useState } from 'react';
import './QuizApp.css';

function QuizApp() {
 
  const questions = [
    {
      question: "React is a _______ library.",
      options: ["Database", "Frontend", "Backend", "Programming Language"],
      answer: "Frontend",
    },
    {
      question: "useState is a _______ in React.",
      options: ["Hook", "Component", "Function", "Library"],
      answer: "Hook",
    },
    {
      question: "Which company developed React?",
      options: ["Google", "Facebook", "Microsoft", "Apple"],
      answer: "Facebook",
    },
    {
      question: "JSX stands for?",
      options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Extra"],
      answer: "JavaScript XML",
    },
    {
      question: "Which one is used for routing in React?",
      options: ["React Router", "React Dom", "Redux", "Node.js"],
      answer: "React Router",
    },
    {
      question: "What is the virtual DOM?",
      options: ["A database", "A representation of the UI", "A browser API", "A JavaScript library"],
      answer: "A representation of the UI",
    },
    {
      question: "Which method is used to create a React component?",
      options: ["createComponent()", "makeComponent()", "React.createClass()", "render()"],
      answer: "React.createClass()",
    },
    {
      question: "How do you pass data to a React component?",
      options: ["Using state", "Using props", "Using methods", "Using variables"],
      answer: "Using props",
    },
    {
      question: "What is the purpose of useEffect hook?",
      options: ["To manage state", "To handle side effects", "To create components", "To style components"],
      answer: "To handle side effects",
    },
    {
      question: "What is the return value of useEffect?",
      options: ["A function", "An object", "A promise", "Nothing"],
      answer: "Nothing",
    }
  ];

  const [currentQ, setCurrentQ] = useState(0); 
  const [score, setScore] = useState(0);       
  const [showScore, setShowScore] = useState(false); 


  const handleOptionClick = (option) => {
    if (option === questions[currentQ].answer) {
      setScore(score + 1);
    }
    const nextQ = currentQ + 1;
    if (nextQ < questions.length) {
      setCurrentQ(nextQ);
    } else {
      setShowScore(true); 
    }
  };


  const resetQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowScore(false);
  };

  return (
    <div className="quiz-container">
      <h1>Mini Quiz App</h1>
      
      {showScore ? (
        <div className="score-section">
          <h2>Your Score: {score} / {questions.length}</h2>
          <button className="reset-btn" onClick={resetQuiz}>Reset Quiz</button>
        </div>
      ) : (
        <div className="question-section">
          <h2>{questions[currentQ].question}</h2>
          <div className="options">
            {questions[currentQ].options.map((option, index) => (
              <button key={index} onClick={() => handleOptionClick(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default QuizApp;
