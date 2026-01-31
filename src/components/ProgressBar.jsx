import React from 'react';

export default function ProgressBar({ current, total }) {
  const width = ((current + 1) / total) * 100;
  return (
    <div className="progress-wrapper">
      <div className="progress-info">
        <span>Question {current + 1} / {total}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${width}%` }}></div>
      </div>
    </div>
  );
}