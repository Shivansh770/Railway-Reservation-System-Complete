import React, { useState, useEffect } from 'react';
import './Refund.css';
import { useNavigate } from 'react-router-dom';
const Refund = ({ refund, onClose }) => {
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const [showBlast, setShowBlast] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setShowBlast(true); // Trigger blast animation after loading completes
      setSuccessMessage('Your cancellation was successful.'); // Set success message
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleGoBack = () => {

    setShowBlast(false); // Hide blast animation
    navigate('/getbookings');
  }

  return (
    <div className="refund-overlay">
      <div className="refund-card">
        {loading && (
          <div className="overlay-text">
            <p>Processing your cancellation...</p>
          </div>
        )}
        {!loading && (
          <div className="overlay-text">
            <p>{successMessage}</p>
          </div>
        )}
        <div className={`refund-actions ${showBlast ? 'blast-animation' : ''}`}>
          {loading && (
            <div className="loading-animation">
              <div className="loader"></div>
            </div>
          )}
          {!loading && (
            <div className="success-message">
              <p>Your amount will be credited to your account within 3-4 working days.</p>
              <br/>
              <button onClick={handleGoBack} className="close-button">
                Go Back
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Refund;
