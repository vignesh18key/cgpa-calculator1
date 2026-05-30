import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Regulation() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const regulations = ['2017', '2021', '2025'];

  return (
    <div className="app">
      <nav className="navbar">
        <span className="logo">🎓 CGPA Calc</span>
        <span className="step">Step 1 of 4</span>
      </nav>

      <div className="hero">
        <h2>Select Your Regulation</h2>
        <p className="desc">உன் regulation எது?</p>

        <div className="reg-cards">
          {regulations.map(reg => (
            <div
              key={reg}
              className={`reg-card ${selected === reg ? 'active' : ''}`}
              onClick={() => setSelected(reg)}
            >
              <span>📋</span>
              <h3>Regulation {reg}</h3>
            </div>
          ))}
        </div>

        <button
          className="btn-main"
          disabled={!selected}
          onClick={() => navigate('/department', { state: { regulation: selected } })}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default Regulation;