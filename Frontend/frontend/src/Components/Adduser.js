import React, { useState } from "react";
import axios from "axios";
import "./register.css";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

const AddUser = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateEmail(email)) {
      setErrorMessage("Invalid email format");
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }

    if (!validatePhone(phone)) {
      setErrorMessage("Invalid phone number. It should be 10 digits long.");
      setTimeout(() => setErrorMessage(''), 3000);
      return;
    }

    const newUser = {
      username: username,
      email: email,
      fullName: fullName,
      phone: phone
    };

    try {
      const response = await axios.post('http://localhost:5033/api/User/AddUser', newUser);

      if (response.status === 200) {
        toast.success("User added successfully");
        // Reset form fields
        setUsername("");
        setEmail("");
        setFullName("");
        setPhone("");
        setErrorMessage("");
        navigate('/login');
      } else {
        setErrorMessage(response.data);
        setTimeout(() => setErrorMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error adding user:', error);
      setErrorMessage("Failed to add user. Please try again.");
      setTimeout(() => setErrorMessage(''), 3000);
    }
  };

  return (
    <div className="add-user-container">
      <div className="add-user-content">
        <div className="add-user-image"></div>
        <form className="add-user-form" onSubmit={handleSubmit}>
          <h2>Register</h2>
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          <div className="input-field-add-user">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter username"
            />
            <span className="focus-border"></span>
          </div>
          <div className="input-field-add-user">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter email"
            />
            <span className="focus-border"></span>
          </div>
          <div className="input-field-add-user">
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              placeholder="Enter full name"
            />
            <span className="focus-border"></span>
          </div>
          <div className="input-field-add-user">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              placeholder="Enter phone number"
            />
            <span className="focus-border"></span>
          </div>
          <button className="button-register"><span>Register</span></button>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
