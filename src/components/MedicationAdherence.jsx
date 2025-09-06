// File: src/components/MedicationAdherence.jsx
import React from 'react';
import './MedicationAdherence.css';

const MedicationAdherence = () => {
  return (
    <div className="medication-adherence">
      <h2>Medication Adherence</h2>
      <div className="adherence-container">
        <span className="adherence-percentage">86%</span>
        <div className="status">medium</div>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{width: '86%'}}></div>
      </div>
    </div>
  );
};

export default MedicationAdherence;