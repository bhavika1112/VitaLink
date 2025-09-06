// File: src/components/BloodSugarTrend.jsx
import React from 'react';
import './BloodSugarTrend.css';

const BloodSugarTrend = () => {
  // Sample data for the chart
  const chartData = [
    { day: '30/08', value: 115 },
    { day: '31/08', value: 100 },
    { day: '01/09', value: 120 },
    { day: '02/09', value: 85 },
    { day: '03/09', value: 110 },
    { day: '04/09', value: 95 },
    { day: '05/09', value: 105 }
  ];

  return (
    <div className="blood-sugar-trend">
      <h2>Blood Sugar Trend (Last 7 Days)</h2>
      
      <div className="chart-container">
        {/* Y-axis with labels */}
        <div className="y-axis">
          <span>140</span>
          <span>120</span>
          <span>100</span>
          <span>80</span>
          <span>60</span>
        </div>

        {/* Chart area */}
        <div className="chart-area">
          {/* Horizontal grid lines */}
          <div className="grid-line" style={{ top: '0%' }}></div>
          <div className="grid-line" style={{ top: '25%' }}></div>
          <div className="grid-line" style={{ top: '50%' }}></div>
          <div className="grid-line" style={{ top: '75%' }}></div>
          <div className="grid-line" style={{ top: '100%' }}></div>

          {/* Normal range indicator */}
          <div className="normal-range-area">
            <span className="normal-range-label">Normal Range</span>
          </div>

          {/* Data points and line */}
          <div className="data-line">
            {chartData.map((data, index) => {
              const position = ((140 - data.value) / 80) * 100;
              return (
                <div key={index} className="data-point-container" style={{ left: `${(index / 6) * 100}%` }}>
                  <div 
                    className="data-point" 
                    style={{ bottom: `${position}%` }}
                    title={`${data.value} mg/dL on ${data.day}`}
                  ></div>
                  <span className="day-label">{data.day}</span>
                </div>
              );
            })}
            
            {/* Connect points with lines */}
            <svg className="trend-line" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polyline
                fill="none"
                stroke="#3498db"
                strokeWidth="2"
                points={chartData.map((data, index) => {
                  const x = (index / 6) * 100;
                  const y = 100 - ((140 - data.value) / 80) * 100;
                  return `${x},${y}`;
                }).join(' ')}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* X-axis with labels */}
      <div className="x-axis">
        {chartData.map((data, index) => (
          <span key={index} className="x-label">{data.day}</span>
        ))}
      </div>

      <p className="trend-info">Normal range: 80-120 mg/dL</p>
    </div>
  );
};

export default BloodSugarTrend;