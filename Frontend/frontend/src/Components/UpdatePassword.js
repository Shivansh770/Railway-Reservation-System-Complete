import React, { useState } from 'react';
import axios from 'axios';
import './UpdatePassword.css'; // Import your CSS file for styling
import UserProfile from './UserProfile';

const UpdatePassword = () => {
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    try {
      const response = await axios.post(`http://localhost:5033/api/User/UpdatePassword/${localStorage.getItem("username")}/${password}/${newPassword}`);
      
      if (response.status === 200) {
        setSuccessMessage(response.data);
        alert("Password updated successfully");
      } else {
        setErrorMessage('Failed to update password.');
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setErrorMessage(error.response.data);
      } else {
        setErrorMessage('Failed to update password. Please try again later.');
      }
    }
  };

  return (
    <div className="update-password-page">
      <div className="sidebar">
        <UserProfile />
      </div>
      <div className="content">
        <div className="update-password-container">
          <h2>Update Password</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-field-add-user">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder='Enter current password'
              />
              <span className="focus-border"></span>
            </div>
            <div className="input-field-add-user">
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                placeholder='Enter new password'
              />
              <span className="focus-border"></span>
            </div>
            <button type="submit" className="btn2">Update Password</button>
          </form>
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          {successMessage && <p className="success-message">{successMessage}</p>}

        </div>
      </div>
    </div>
  );
};

export default UpdatePassword;
