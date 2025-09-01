import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Login.css';

const Login = ({ setIsLoggedIn }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const[successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleLogin = async () => {
        try {
            const response = await axios.get(`http://localhost:5033/api/User/UserLogin/${username}/${password}`);

            if (response.status === 200) {
                setSuccessMessage('Login successful');
                setTimeout(() => setSuccessMessage(''), 2000);
                toast.success('Login successful');
                setIsLoggedIn(true); // Update isLoggedIn state
                localStorage.setItem('username', response.data.username);
                localStorage.setItem('role', response.data.role); // Store role in localStorage

                if (response.data.role === 'Admin') {
                    navigate('/adminhomepage'); // Redirect to admin homepage if role is admin
                } else {
                    if (location.pathname === '/addbooking') {
                        navigate('/addbooking'); // Redirect to addbooking page if trying to access it directly
                    } else {
                        navigate('/home'); // Redirect to home page after login
                    }
                }
            } else {
                setErrorMessage('Username or Password Incorrect');
                toast.error('Username or Password Incorrect');
                setTimeout(() => setErrorMessage(''), 2000); // Clear the error message after 2 seconds
            }
        } catch (error) {
            console.error('Error:', error);
            setErrorMessage('Username or Password Incorrect');
            toast.error('Username or Password Incorrect');
            setTimeout(() => setErrorMessage(''), 2000); // Clear the error message after 2 seconds
        }
    };

    return (
        <div className="login-page">
            <ToastContainer />
            <div className="login-container">
                <div className="login-content">
                    <div className="login-image"></div>
                    <div className="login-form">
                        <h2>Login</h2>
                        <div className="input-field-add-user">
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter Username"
                                required
                            />
                            <span className="focus-border"></span>
                        </div>
                        <div className="input-field-add-user">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter Password"
                                required
                            />
                            <span className="focus-border"></span>
                        </div>
                        <button className='button-login' onClick={handleLogin}>Login</button>
                        {errorMessage && <p className="error-message">{errorMessage}</p>}
                        <br />
                        <Link className="link-forgot-password" to="/forgotpassword">Forgot Password?</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
