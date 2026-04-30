import React from "react";

function Question({ data, onAnswer, number }) {
  return (
    <div>
      <h2>Question {number}</h2>
      <h3>{data.question}</h3>

      {data.options.map((option, index) => (
        <button
          key={index}
          onClick={() => onAnswer(option)}
          style={{
            display: "block",
            margin: "10px auto",
            padding: "10px",
            width: "200px"
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Question;
