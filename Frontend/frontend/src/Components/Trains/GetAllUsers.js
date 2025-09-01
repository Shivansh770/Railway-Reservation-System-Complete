import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './GetAllUsers.css'; // Import your CSS file
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons'; const GetAllUsers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:5033/api/User/GetAllUsers');
        setUsers(response.data);
        setFilteredUsers(response.data);
        setError('');
      } catch (error) {
        console.error('Error fetching users:', error);
        setError('Failed to fetch users. Please try again.');
      }
    };

    fetchUsers();
  }, []);

  const handleDeleteUser = async (user) => {
    try {
      const confirmDelete = window.confirm('Are you sure you want to delete this user?');
      if (!confirmDelete) {
        return;
      }
      const response = await axios.delete(`http://localhost:5033/api/User/DeleteUser/${user.username}/${user.password}`);
      if (response.status === 200) {
        setUsers(prevUsers => prevUsers.filter(u => u.userId !== user.userId));
        setFilteredUsers(prevUsers => prevUsers.filter(u => u.userId !== user.userId));
        alert('User deleted successfully');
        console.log(`User ${user.userId} deleted successfully`);
      } else {
        alert('Failed to delete user');
        console.error(`Failed to delete user ${user.userId}`);
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('Failed to delete user. Please try again.');
    }
  };

  const handleSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    setSearchTerm(searchTerm);
    const filteredData = users.filter(user =>
      user.username.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm)
    );
    setFilteredUsers(filteredData);
  };

  const handleBookingDetails = (user) => {
    localStorage.setItem('selectedUser',user.username)
    navigate('/bookingsbyuser');
  };
  return (
    <div className="container-users">
      <h2>User List</h2>

      {error && <p className="error">{error}</p>}

      <div className="search-container-user">
        <input
          type="text"
          placeholder="Search by Username or Email"
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
       </div>

      <div className="fetched-tiers-container">
        {filteredUsers.length > 0 && (
          <div>
            {/* <h3>Fetched Users</h3> */}
            <ul className="train-list">
              {filteredUsers.map((user, index) => (
                <li className="train-item" key={index}>
                  <div className="train-details">
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <div className="actionx">
                    <button className="delet-btn" onClick={() => handleDeleteUser(user)}>
                        <FontAwesomeIcon icon={faTrash} className='fa-trash-user'/> Delete
                      </button>
                      <button className="booking-button" onClick={() => handleBookingDetails(user)}>Booking Details</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {filteredUsers.length === 0 && (
          <p>No users found.</p>
        )}
      </div>
    </div>
  );
};

export default GetAllUsers;
