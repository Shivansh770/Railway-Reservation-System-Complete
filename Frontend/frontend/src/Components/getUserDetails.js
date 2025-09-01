import React, { useState, useEffect } from "react";
import axios from "axios";
import "./getUserDetails.css";
import UserProfile from "./UserProfile";
import img from './picture.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrashAlt } from '@fortawesome/free-solid-svg-icons'; // Import FontAwesome icons

const GetUserDetails = () => {
  const [userData, setUserData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [updatedUserData, setUpdatedUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    zipCode: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5033/api/User/GetUserByUsername/${localStorage.getItem("username")}`
        );

        if (response.status === 200) {
          setUserData(response.data);
          setUpdatedUserData({ ...response.data });
          setErrorMessage("");
        } else {
          setUserData(null);
          setErrorMessage("User not found");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        setUserData(null);
        setErrorMessage("Failed to fetch user data. Please try again.");
      }
    };

    fetchUserData();
  }, []);

  const handleEditClick = () => {
    setEditMode(true);
  };

  const handleCancelClick = () => {
    setEditMode(false);
    setUpdatedUserData({
      ...userData,
    });
  };

  const handleSaveClick = async () => {
    try {
      const response = await axios.put(
        `http://localhost:5033/api/User/UpdateUser/${userData.username}`,
        updatedUserData
      );

      if (response.status === 200) {
        setUserData({ ...updatedUserData });
        alert("User data updated successfully");
        setEditMode(false);
      } else {
        setErrorMessage("Failed to update user data");
      }
    } catch (error) {
      console.error("Error updating user data:", error);
      setErrorMessage("Failed to update user data. Please try again.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUpdatedUserData({
      ...updatedUserData,
      [name]: value,
    });
  };

  return (
    <div className="containerbg">
      <UserProfile/>
      
      <div className="gd-user-container">
        <h2 className="h23">User Profile</h2>
        <div className="gd-profile-picture-box">
          <div className="gd-profile-picture">
            <img
              src={img}
              alt="Profile"
              className="gd-profile-image"
            />
          </div>
        </div>

        {errorMessage && <p className="gd-error-message">{errorMessage}</p>}

        <div className="gd-profile-section">
          <div className="gd-user-details">
            <div className="gd-fields-container">
              <div className="gd-field">
                <label>User Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={updatedUserData.username}
                  onChange={handleInputChange}
                  disabled={!editMode}
                />
              </div>
              <div className="gd-field">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={updatedUserData.lastName}
                  onChange={handleInputChange}
                  disabled={!editMode}
                />
              </div>
              <div className="gd-field">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={updatedUserData.fullName}
                  onChange={handleInputChange}
                  disabled={!editMode}
                />
              </div>
              <div className="gd-field">
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={updatedUserData.phone}
                  onChange={handleInputChange}
                  disabled={!editMode}
                />
              </div>
              <div className="gd-field1">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="gd-email-input"
                  value={updatedUserData.email}
                  onChange={handleInputChange}
                  disabled={!editMode}
                />
              </div>
            </div>
          </div>
        </div>

        {!editMode && (
          <FontAwesomeIcon icon={faEdit} className="edit-icon-user" onClick={handleEditClick}/>
        )}

        {editMode && (
          <div className="gd-edit-mode">
            <button className="gd-save-button" onClick={handleSaveClick}>
              Save
            </button>
            <button className="gd-cancel-button" onClick={handleCancelClick}>
              Cancel
            </button>
          </div>
        )}
      </div>
      </div>
  );
};

export default GetUserDetails;