// File: src/components/HealthDashboard.jsx
import React, { useState } from 'react';
import HealthScore from './HealthScore';
import MedicationAdherence from './MedicationAdherence';
import ActionRequired from './ActionRequired';
import MedicationsToday from './MedicationsToday';
import NextAppointment from './NextAppointment';
import RecentVitals from './RecentVitals';
import BloodSugarTrend from './BloodSugarTrend';
import './HealthDashboard.css';

const HealthDashboard = () => {
  const [activeSection, setActiveSection] = useState('health-pulse');

  const menuItems = [
    { id: 'health-pulse', label: 'Health Pulse', description: 'Overview & Health Score' },
    { id: 'smartremind', label: 'SmartRemind', description: 'Medication Management' },
    { id: 'prepsmart', label: 'PrepSmart', description: 'Appointment Tracking' },
    { id: 'trendspotter', label: 'TrendSpotter', description: 'Vitals & Trends' },
    { id: 'carecircle', label: 'CareCircle', description: 'Family Coordination' }
  ];

  return (
    <div className="health-dashboard">
      {/* Navigation Menu Bar */}
      <header className="dashboard-header">
        <div className="header-brand">
          <h1>Vitalink</h1>
          <p>Your proactive health companion</p>
        </div>
        
        <nav className="header-nav">
          {menuItems.map(item => (
            <div 
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <span className="nav-label">{item.label}</span>
              <span className="nav-description">{item.description}</span>
            </div>
          ))}
        </nav>
        
        <div className="header-user">
          <div className="user-avatar">JD</div>
        </div>
      </header>

      {/* Main Content - Single Column */}
      <div className="dashboard-content">
        <HealthScore />
        <MedicationAdherence />
        <ActionRequired />
        
        {/* Three components in a row */}
        <div className="three-column-row">
          <MedicationsToday />
          <NextAppointment />
          <RecentVitals />
        </div>
        
        <BloodSugarTrend />
      </div>
    </div>
  );
};

export default HealthDashboard;