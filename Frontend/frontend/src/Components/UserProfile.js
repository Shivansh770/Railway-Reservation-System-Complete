import React, { useState } from 'react';
import './UserProfile.css';
import { Link } from 'react-router-dom';

const UserProfile = () => {
  const [isOpen, setIsOpen] = useState(true); // Open sidebar by default

  const handleMouseEnter = () => {
    setIsOpen(false); // Close sidebar on mouse enter
  };

  const handleMouseLeave = () => {
    setIsOpen(true); // Open sidebar on mouse leave
  };

  return (
    <div className={`containerus ${isOpen ? 'nav-open' : ''}`}>
      <nav
        className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <ul className="sidebar-nav">
          <li className="sidebar-item">
            <Link to="/getuserdetails">
              <i className="fas fa-user"></i>
              <span className={!isOpen ? "nav-text-visible" : "nav-text-hidden"}>&nbsp;Profile</span>
            </Link>
          </li>
          <li className="sidebar-item">
            <Link to="/getuserdetails">
              <i className="fas fa-edit"></i>
              <span className={!isOpen ? "nav-text-visible" : "nav-text-hidden"}>&nbsp;Edit Profile</span>
            </Link>
          </li>
          <li className="sidebar-item">
            <Link to="/getbookings">
              <i className="fas fa-calendar-alt"></i>
              <span className={!isOpen ? "nav-text-visible" : "nav-text-hidden"}>&nbsp;Bookings Details</span>
            </Link>
          </li>
          <li className="sidebar-item">
            <Link to="/updatepassword">
              <i className="fas fa-key"></i>
              <span className={!isOpen ? "nav-text-visible" : "nav-text-hidden"}>&nbsp;Change Password</span>
            </Link>
          </li>
          <li className="sidebar-item">
            <Link to="/logout">
              <i className="fas fa-sign-out-alt"></i>
              <span className={!isOpen ? "nav-text-visible" : "nav-text-hidden"}>&nbsp;Logout</span>
            </Link>
          </li>
          <li className="sidebar-item">
            <Link to="/deleteuser">
              <i className="fas fa-trash-alt"></i>
              <span className={!isOpen ? "nav-text-visible" : "nav-text-hidden"}>&nbsp;Delete Account</span>
            </Link>
          </li>
        </ul>
      </nav>
      <div className="content" onMouseEnter={handleMouseEnter}>
        {/* Your main content goes here */}
      </div>
    </div>
  );
};

export default UserProfile;
