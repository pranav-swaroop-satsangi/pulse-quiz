import React, { useEffect, useState } from "react";
import { playSound } from "../utils/sound";

export default function QuestionCard({ question, onSelect, streak }) {
  const [selected, setSelected] = useState(null);
  const [shake, setShake] = useState(false);

  const handleSelect = (idx) => {
    if (selected !== null) return;

    playSound("click");
    setSelected(idx);

    const isCorrect = idx === question.correct;

    if (isCorrect) {
      playSound("correct");
    } else {
      playSound("wrong");
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }

    setTimeout(() => {
      onSelect(idx, question.correct);
      setSelected(null);
    }, 800);
  };

  // 🔑 Keyboard support (A / B / C / D)
  useEffect(() => {
    const handleKey = (e) => {
      const keyMap = { a: 0, b: 1, c: 2, d: 3 };
      const idx = keyMap[e.key.toLowerCase()];
      if (idx !== undefined) handleSelect(idx);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selected]); // safe dependency

  return (
    <div className={`question-wrapper ${shake ? "shake" : ""}`}>
      
      {/* STREAK */}
      {streak > 0 && (
        <div className={`streak-badge ${streak >= 3 ? "mega-streak" : ""}`}>
          🔥 {streak} STREAK
        </div>
      )}

      {/* TIMER RING */}
      <div className="timer-ring"></div>

      <div className="glass-card question-card">
        <h2 className="question-text">{question.text}</h2>

        <div className="options-list">
          {question.options.map((opt, idx) => {
            let className = "option-card";

            if (selected !== null) {
              if (idx === question.correct) className += " correct";
              else if (idx === selected) className += " wrong";
              else className += " disabled";
            }

            return (
              <button
                key={idx}
                className={className}
                onClick={() => handleSelect(idx)}
              >
                <span className="option-index">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="option-label">{opt}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
