import React from 'react';
import { questionSheets } from './data/questions';
import { useQuiz } from './hooks/useQuiz';
import QuestionCard from './components/QuestionCard';
import ProgressBar from './components/ProgressBar';

export default function App() {
  const { state, goToSelect, selectSheet, submitAnswer, restart } = useQuiz(questionSheets);

  return (
    <main className="app-orchestrator">
      {state.status === 'START' && (
        <div className="glass-card animate-in">
          <h1 className="neon-title">QUIZ MATRIX</h1>
          <p className="subtitle">Enter the knowledge domain to begin.</p>
          <button className="btn-neon" onClick={goToSelect}>INITIALIZE SYSTEM</button>
        </div>
      )}

      {state.status === 'SELECTING' && (
        <div className="sheet-selection-grid animate-in">
          <h2 className="section-title">SELECT DATA SHEET</h2>
          <div className="grid">
            {Object.keys(questionSheets).map(name => (
              <div key={name} className="sheet-card" onClick={() => selectSheet(name)}>
                <h3>{name}</h3>
                <span>10 Questions</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {state.status === 'PLAYING' && (
        <div className="play-container animate-in">
          <ProgressBar current={state.currentIndex} total={10} />
          <QuestionCard
            question={questionSheets[state.activeSheet][state.currentIndex]}
            onSelect={submitAnswer}
            streak={state.streak}
          />
        </div>
      )}

      {state.status === 'FINISHED' && (
        <div className="glass-card animate-in">
          <h1 className="neon-title">ANALYSIS COMPLETE</h1>
          <div className="results-grid">
            <div className="result-item">
              <label>Score</label>
              <div className="value">{state.score}/100</div>
            </div>
            <div className="result-item">
              <label>Accuracy</label>
              <div className="value">{(state.score / 100) * 100}%</div>
            </div>
            <div className="result-item">
              <label>Peak Streak</label>
              <div className="value">🔥 {state.bestStreak}</div>
            </div>
          </div>
          <button className="btn-neon" onClick={restart}>NEW MISSION</button>
        </div>
      )}
    </main>
  );
}