import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { regulation, department, semesters } = location.state || {};
  const [selected, setSelected] = useState(null);
  const [paying, setPaying] = useState(false);

  const methods = [
    { id: 'gpay', icon: '📱', name: 'Google Pay' },
    { id: 'phonepe', icon: '💜', name: 'PhonePe' },
    { id: 'netbanking', icon: '🏦', name: 'Net Banking' },
  ];

  const handlePay = () => {
    if (!selected) return;
    setPaying(true);
    setTimeout(() => {
      navigate('/result', {
        state: { regulation, department, semesters }
      });
    }, 2000);
  };

  return (
    <div className="app">
      <nav className="navbar">
        <span className="logo">CGPA Calc</span>
        <span className="step">Step 4 of 4</span>
      </nav>
      <div className="hero">
        <div className="pay-summary">
          <p>{regulation} | {department} | {semesters} Sems</p>
        </div>
        <h2>Complete Payment</h2>
        <div className="price-badge">Rs.5 only</div>
        <p className="desc">Pay panni CGPA calculate pannunga!</p>
        <div className="pay-methods">
          {methods.map(m => (
            <div key={m.id}
              className={`pay-card ${selected === m.id ? 'active' : ''}`}
              onClick={() => setSelected(m.id)}>
              <span>{m.icon}</span>
              <p>{m.name}</p>
            </div>
          ))}
        </div>
        <button
          className="btn-main"
          disabled={!selected || paying}
          onClick={handlePay}>
          {paying ? 'Processing...' : 'Pay Rs.5'}
        </button>
        <p className="price">Secure payment via Razorpay</p>
      </div>
    </div>
  );
}

export default Payment;