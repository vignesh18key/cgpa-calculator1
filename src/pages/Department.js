import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Department() {
  const navigate = useNavigate();
  const location = useLocation();
  const regulation = location.state?.regulation;

  const departments = ['CSE','ECE','IT','MECH','CIVIL','EEE'];

  return (
    <div className="app">
      <nav className="navbar">
        <span className="logo">🎓 CGPA Calc</span>
        <span className="step">Step 2 of 4</span>
      </nav>
      <div className="hero">
        <h2>Select Department</h2>
        <p className="desc">Regulation {regulation} — உன் dept எது?</p>
        <div className="reg-cards">
          {departments.map(dept => (
            <div key={dept} className="reg-card"
              onClick={() => navigate('/upload',
                { state: { regulation, department: dept }})}>
              <h3>{dept}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Department;