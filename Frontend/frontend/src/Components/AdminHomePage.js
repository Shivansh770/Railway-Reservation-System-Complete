import React, { useState } from 'react';
import './AdminHomePage.css';
import trainnImage from './trainn.png';
import userImage from './user.png';
import passengerImage from './passenger.png';
import { Link } from 'react-router-dom';
import AvailableSeats from './AvailableSeats'; // Import the AvailableSeats component
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

const AdminHomePage = () => {
    const [showAvailableSeats, setShowAvailableSeats] = useState(false);

    const toggleAvailableSeats = () => {
        setShowAvailableSeats(!showAvailableSeats);
    };

    return (
        <div className="admin-home-page">
            <header>
                <h1>Welcome to Admin Dashboard</h1>
            </header>
            <main>
                <div className="image-container">
                    <Link to="/getalltrains" className='x1'>
                        <div className="image-box">
                            <img src={trainnImage} alt="Train" />
                            <div className="image-name-box">
                                <p className="image-name">Train</p>
                            </div>
                        </div>
                    </Link>
                    <Link to="/getallusers" className='x2'>
                        <div className="image-box">
                            <img src={userImage} alt="User" />
                            <div className="image-name-box">
                                <p className="image-name">User</p>
                            </div>
                        </div>
                    </Link>
                    <Link to="/trainpassengerlist" className='x3'>
                        <div className="image-box">
                            <img src={passengerImage} alt="Passenger" />
                            <div className="image-name-box">
                                <p className="image-name">Passenger</p>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="available-seats-link">
                    <button onClick={toggleAvailableSeats}>
                        {showAvailableSeats ? 'Hide Available Seats' : 'Show Available Seats'}
                    </button>
                </div>
                {showAvailableSeats && <AvailableSeats />}
            </main>
            <footer className="footer">
                <div className="footer-adin-content">
                    <div className="footer-admin-section about">
                        <h2 className="footer-title">Admin Dashboard</h2>
                        <p>&copy; 2024 Admin Dashboard. All rights reserved.</p>
                    </div>
                    <div className="footer-admin-section links">
                        <h2 className="footer-admin-title">Quick Links</h2>
                        <ul>
                            <li><Link to="/getalltrains">All Trains</Link></li>
                            <li><Link to="/getallusers">All Users</Link></li>
                            <li><Link to="/trainpassengerlist">Passenger List</Link></li>
                            <li><Link to="/admin/settings">Settings</Link></li>
                        </ul>
                    </div>
                    <div className="footer-admin-section contact">
                        <h2 className="footer-title">Contact Us</h2>
                        <p><FontAwesomeIcon icon={faEnvelope} /> admin@railway.com</p>
                        <p><FontAwesomeIcon icon={faPhone} /> +1 234 567 890</p>
                    </div>
                    <div className="footer-admin-section social">
                        <h2 className="footer-title">Follow Us</h2>
                        <Link to="#"><FontAwesomeIcon icon={faFacebook} className="social-icon" /></Link>
                        <Link to="#"><FontAwesomeIcon icon={faTwitter} className="social-icon" /></Link>
                        <Link to="#"><FontAwesomeIcon icon={faInstagram} className="social-icon" /></Link>
                        <Link to="#"><FontAwesomeIcon icon={faLinkedin} className="social-icon" /></Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default AdminHomePage;
