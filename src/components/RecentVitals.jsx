// File: src/components/RecentVitals.jsx
import React from 'react';
import './RecentVitals.css';

const RecentVitals = () => {
  return (
    <div className="recent-vitals">
      <h2>Recent Vitals</h2>
      <div className="vitals-container">
        <span className="vitals-value">105 mg/dL</span>
        <div className="vitals-indicator">
          <span className="indicator-dot"></span>
          <p className="vitals-status">✓ Blood sugar (within range)</p>
        </div>
      </div>
    </div>
  );
};

export default RecentVitals;