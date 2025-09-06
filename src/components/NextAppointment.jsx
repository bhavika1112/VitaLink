// File: src/components/NextAppointment.jsx
import React from 'react';
import './NextAppointment.css';

const NextAppointment = () => {
  return (
    <div className="next-appointment">
      <h2>Next Appointment</h2>
      <div className="appointment-container">
        <span className="appointment-days">1 days</span>
        <p className="appointment-type">Cardiology Checkup</p>
      </div>
    </div>
  );
};

export default NextAppointment;