import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = ({ setIsLoggedIn }) => {
    const navigate = useNavigate();

    useEffect(() => {
        // Clear any authentication tokens or session information (if needed)
        localStorage.clear();

        // Update isLoggedIn state to false
        setIsLoggedIn(false);

        // Redirect to login page after logout
        navigate('/login');
    }, [navigate, setIsLoggedIn]);

    return (
        <div>
            <p>Logging out...</p>
            {/* Optionally, you can display a message or spinner during logout */}
        </div>
    );
};

export default Logout;
