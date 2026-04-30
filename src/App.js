import React, { useState } from "react";
import Question from "./components/Question";
import Result from "./components/Result";

function App() {
  const quizData = [
    {
      question: "What is JSX?",
      options: ["Java XML", "JavaScript XML", "JSON XML", "None"],
      answer: "JavaScript XML"
    },
    {
      question: "Which hook is used for state?",
      options: ["useState", "useEffect", "useRef", "useMemo"],
      answer: "useState"
    },
    {
      question: "React is developed by?",
      options: ["Google", "Facebook", "Microsoft", "Amazon"],
      answer: "Facebook"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }

    const next = currentQuestion + 1;

    if (next < quizData.length) {
      setCurrentQuestion(next);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Quiz App</h1>

      {showResult ? (
        <Result score={score} total={quizData.length} />
      ) : (
        <Question
          data={quizData[currentQuestion]}
          onAnswer={handleAnswer}
          number={currentQuestion + 1}
        />
      )}
    </div>
  );
}

export default App;
