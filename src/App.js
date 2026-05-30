import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import Regulation from './pages/Regulation';
import Department from './pages/Department';
import Upload from './pages/Upload';
import Payment from './pages/Payment';
import Result from './pages/Result';

function Home() {
  const navigate = useNavigate();
  return (
    <div className="app">
      <nav className="navbar">
        <span className="logo">🎓 CGPA Calc</span>
        <span className="tagline">Anna University</span>
      </nav>
      <div className="hero">
        <div className="badge">Free Tool for Students</div>
        <h1>Calculate Your<br/>
          <span className="highlight">CGPA Instantly</span>
        </h1>
        <p className="desc">
          Marksheet photo upload பண்ணு —<br/>
          Semester-wise & Overall CGPA automatic ஆ கிடைக்கும்!
        </p>
        <div className="features">
          <div className="feature-card"><span>📸</span><p>Photo Upload</p></div>
          <div className="feature-card"><span>🎯</span><p>All Regulations</p></div>
          <div className="feature-card"><span>📊</span><p>All Semesters</p></div>
          <div className="feature-card"><span>⚡</span><p>Instant Result</p></div>
        </div>
        <button className="btn-main" onClick={() => navigate('/regulation')}>
          Calculate My CGPA →
        </button>
        <p className="price">Only ₹5 per calculation</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/regulation" element={<Regulation />} />
        <Route path="/department" element={<Department />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </Router>
  );
}

export default App;