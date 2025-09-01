import React, { useState } from 'react';
import axios from 'axios';
import './ForgotPassword.css'; // Import your CSS file for styling
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [userName, setUserName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.get(`http://localhost:5033/api/User/ForgotPassword/${userName}`);

      if (response.status === 200) {
        setSuccessMessage(response.data);
        alert("Password reset email sent successfully");
        navigate('/login');
      } else {
        setErrorMessage('Failed to send password reset email.');
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setErrorMessage(error.response.data);
      } else {
        setErrorMessage('Failed to send password reset email. Please try again later.');
      }
    }
  };

  return (
    <div className="forgot-password-container">
      <h2>Forgot Password</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-field">
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
            placeholder='Enter user name'
          />
          <span className="focus-border"></span>
        </div>
        <button type="submit" className="btn">Submit</button>
      </form>
      {errorMessage && <p className="error-message">{errorMessage}</p>}
      {successMessage && <p className="success-message">{successMessage}</p>}
    </div>
  );
};

export default ForgotPassword;
