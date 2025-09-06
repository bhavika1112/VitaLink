// File: src/components/ActionRequired.jsx
import React from 'react';
import './ActionRequired.css';

const ActionRequired = () => {
  return (
    <div className="action-required">
      <h2>Action Required</h2>
      <div className="action-card">
        <p>Cardiology Checkup tomorrow - 2 preparation tasks remaining</p>
        <button className="action-button">View Tasks</button>
      </div>
    </div>
  );
};

export default ActionRequired;