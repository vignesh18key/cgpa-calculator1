import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Upload() {
  const navigate = useNavigate();
  const location = useLocation();
  const { regulation, department } = location.state || {};
  
  const [semesters, setSemesters] = useState(null);
  const [method, setMethod] = useState(null);

  return (
    <div className="app">
      <nav className="navbar">
        <span className="logo">🎓 CGPA Calc</span>
        <span className="step">Step 3 of 4</span>
      </nav>

      <div className="hero">
        <p className="desc">{regulation} | {department}</p>

        {/* Semester Select */}
        {!semesters && (
          <>
            <h2>How many semesters completed?</h2>
            <div className="sem-grid">
              {[1,2,3,4,5,6,7,8].map(n => (
                <div key={n} className="sem-card"
                  onClick={() => setSemesters(n)}>
                  Sem {n}
                </div>
              ))}
            </div>
          </>
        )}

        {/* Method Select */}
        {semesters && !method && (
          <>
            <h2>{semesters} Semester{semesters > 1 ? 's' : ''} Selected ✅</h2>
            <p className="desc">எப்படி grades enter பண்ண விரும்புற?</p>
            <div className="method-cards">
              <div className="method-card" onClick={() => setMethod('upload')}>
                <span>📸</span>
                <h3>Photo Upload</h3>
                <p>Marksheet photo upload பண்ணு</p>
              </div>
              <div className="method-card" onClick={() => setMethod('manual')}>
                <span>✏️</span>
                <h3>Manual Entry</h3>
                <p>Grade நீயே type பண்ணு</p>
              </div>
            </div>
          </>
        )}

        {/* Upload Section */}
        {method === 'upload' && (
          <>
            <h2>📸 Upload Marksheets</h2>
            <p className="desc">{semesters} semester marksheet photos upload பண்ணு</p>
            <div className="upload-box">
              <span>📂</span>
              <p>Click to upload photos</p>
              <input type="file" multiple accept="image/*"/>
            </div>
            <button className="btn-main"
              onClick={() => navigate('/payment',
                { state: { regulation, department, semesters, method }})}>
              Proceed to Payment →
            </button>
          </>
        )}

        {/* Manual Entry */}
        {method === 'manual' && (
          <>
            <h2>✏️ Manual Grade Entry</h2>
            <p className="desc">Coming up next step!</p>
            <button className="btn-main"
              onClick={() => navigate('/payment',
                { state: { regulation, department, semesters, method }})}>
              Proceed to Payment →
            </button>
          </>
        )}

        {/* Back button */}
        {semesters && (
          <button className="btn-back"
            onClick={() => { setSemesters(null); setMethod(null); }}>
            ← Back
          </button>
        )}
      </div>
    </div>
  );
}

export default Upload;