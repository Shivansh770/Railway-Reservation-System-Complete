// Header.jsx

import React from 'react';
import './Header.css';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faHome, faSignInAlt, faUserPlus, faSignOutAlt } from '@fortawesome/free-solid-svg-icons'; // Import necessary icons
import TrainIcon from './TrainIcon.png'; // Import your logo image

const HeaderAdmin = ({ isLoggedIn, setLoggedIn }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Clear any authentication tokens or session information (if needed)
        // For demo, clearing localStorage
        localStorage.clear();

        // Update isLoggedIn state to false
        setLoggedIn(false);

        // Redirect to login page
        navigate('/login');
    };

    return (
        <div className="navbar">
            <div className="navbar-brand">
                <Link to="/adminhomepage"><img src={TrainIcon} alt="Logo" className="logo-image" /></Link>
                {/* <h3>𝓡𝓪𝓲𝓵 𝓡𝓮𝓼𝓮𝓻𝓿𝓮</h3> */}
                
            </div>
            <div className="navbar-links">
                <Link to="/" className="navbar-link">
                    <FontAwesomeIcon icon={faHome} size="lg" /> {/* Home icon */}
                </Link>
                {isLoggedIn ? (
                    <>
                        <Link to="/logout" className="navbar-link" onClick={handleLogout}>
                            <FontAwesomeIcon icon={faSignOutAlt} size="lg" /> {/* Logout icon */}
                        </Link>
                        <Link to="/getuserdetails" className="navbar-link">
                                <FontAwesomeIcon icon={faUser} size="lg" /> {/* User icon */}
                        </Link>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="navbar-link">
                            <FontAwesomeIcon icon={faSignInAlt} size="lg" /> {/* Login icon */}
                        </Link>
                        <Link to="/adduser" className="navbar-link">
                            <FontAwesomeIcon icon={faUserPlus} size="lg" /> {/* Register icon */}
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
};

export default HeaderAdmin;
