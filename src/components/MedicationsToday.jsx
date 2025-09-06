// File: src/components/MedicationsToday.jsx
import React from 'react';
import './MedicationsToday.css';

const MedicationsToday = () => {
  return (
    <div className="medications-today">
      <h2>Medications Today</h2>
      <div className="medications-container">
        <span className="medications-count">1 /3</span>
        <p className="medications-status">All caught up!</p>
      </div>
    </div>
  );
};

export default MedicationsToday;