// File: src/components/HealthScore.jsx
import React from 'react';
import './HealthScore.css';

const HealthScore = () => {
  return (
    <div className="health-score">
      <h2>Today's Health Score</h2>
      <div className="score-container">
        <span className="score">79</span>
        <span className="score-max">/100</span>
      </div>
      <p className="score-message">✔ Good progress, some areas need attention</p>
    </div>
  );
};

export default HealthScore;