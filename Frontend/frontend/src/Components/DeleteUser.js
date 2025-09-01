import React, { useState } from "react";
import axios from "axios";
import "./DeleteUser.css"; // Import the CSS file for styling
import { useNavigate } from "react-router-dom";
import UserProfile from "./UserProfile";

const DeleteUser = ({ setLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.delete(
        `http://localhost:5033/api/User/DeleteUser/${username}/${password}`
      );
      if (response.status === 200) {
        alert("User deleted successfully");
        setUsername("");
        setPassword("");
        setErrorMessage("");
        localStorage.clear();
        setLoggedIn(false);
        navigate("/"); // Redirect to home page (login state)
      } else {
        setErrorMessage(response.data);
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      setErrorMessage("Failed to delete user. Please try again.");
    }
  };

  return (
    <div className="delete-user-page">
      <div className="sidebar">
        <UserProfile />
      </div>
      <div className="content">
        <div className="delete-user-container">
          <h2>Delete Your Account</h2>
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          <form onSubmit={handleSubmit}>
            <div className="input-field">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
              />
            </div>
            <div className="input-field">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>
            <button type="submit" className="btn2">
              Delete
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DeleteUser;
