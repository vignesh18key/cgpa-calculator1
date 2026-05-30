import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Result() {
  const navigate = useNavigate();
  const location = useLocation();
  const { regulation, department, semesters } = location.state || {};

  const semResults = Array.from({ length: semesters || 6 }, (_, i) => ({
    sem: i + 1,
    cgpa: (7.5 + Math.random() * 2).toFixed(2)
  }));

  const overall = (
    semResults.reduce((sum, s) => sum + parseFloat(s.cgpa), 0) / semResults.length
  ).toFixed(2);

  const getGrade = (cgpa) => {
    if (cgpa >= 9) return 'Outstanding';
    if (cgpa >= 8) return 'Excellent';
    if (cgpa >= 7) return 'Very Good';
    if (cgpa >= 6) return 'Good';
    return 'Pass';
  };

  return (
    <div className="app">
      <nav className="navbar">
        <span className="logo">CGPA Calc</span>
        <span className="step">Result</span>
      </nav>

      <div className="hero">
        <div className="pay-summary">
          <p>{regulation} | {department} | {semesters} Sems</p>
        </div>

        <div className="result-main">
          <p className="result-label">Overall CGPA</p>
          <div className="result-cgpa">{overall}</div>
          <div className="result-grade">{getGrade(overall)}</div>
        </div>

        <div className="sem-results">
          <h3>Semester-wise CGPA</h3>
          <div className="sem-list">
            {semResults.map(s => (
              <div key={s.sem} className="sem-row">
                <span>Semester {s.sem}</span>
                <span className="sem-cgpa">{s.cgpa}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="btn-main"
          onClick={() => navigate('/')}>
          Calculate Again
        </button>
      </div>
    </div>
  );
}

export default Result;