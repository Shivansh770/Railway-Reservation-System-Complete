// PaymentSuccess.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PaymentSuccess.css';

const PaymentSuccess = () => {
  const [isLoading, setIsLoading] = useState(true); // State for loading animation
  const [showMessage, setShowMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false); // Turn off loading animation after 5 seconds
    }, 5000); // 5000 milliseconds = 5 seconds

    // After the checkmark animation completes, show message and confetti
    setTimeout(() => {
      setShowMessage(true);
      setShowConfetti(true);
    }, 6500); // Adjust timing as per your checkmark animation duration (1500 + 5000 = 6500)
  }, []);

  return (
    <div className="success-animation">
      {isLoading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p className="loading-text">Loading...</p>
          <p className="loading-message">Please wait while we process your payment</p>
        </div>
      ) : (
        <>
          <div className="circle">
            <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
              <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
          </div>
          {showMessage && (
            <div>
              <p className="success-message">Payment done successfully!</p>
              <Link to="/tickets">
                <button className="navigate-button">Tickets</button>
              </Link>
            </div>
          )}
          <div className="confetti-container">
            {showConfetti && (
              Array.from({ length: 20 }, (_, index) => (
                <div className="confetti" key={index} style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random()}s` }} />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default PaymentSuccess;
