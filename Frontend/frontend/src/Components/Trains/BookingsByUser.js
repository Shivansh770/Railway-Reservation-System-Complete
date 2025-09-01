import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookingsByUser.css';
import { useNavigate } from 'react-router-dom';

const BookingsByUser = ({ username }) => {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(`http://localhost:5033/api/Booking/BookingsByUser/${localStorage.getItem('selectedUser')}`);
        setBookings(response.data);
        setError('');
      } catch (error) {
        console.error('Error fetching bookings:', error);
        setError('Failed to fetch bookings. Please try again.');
      }
    };

    fetchBookings();
  }, [username]);

  const handleSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    setSearchTerm(searchTerm);
    // Filter bookings based on booking ID or booking date
    const filteredData = bookings.filter(booking =>
      booking.bookingId.toString().includes(searchTerm) ||
      new Date(booking.bookingDate).toLocaleDateString().includes(searchTerm)
    );
    setBookings(filteredData);
  };

  const handleViewPassengers = (bookingId) => {
    localStorage.setItem('selectedBooking', bookingId);
    navigate('/passengerslist');
    // Implement logic to navigate or show passengers for the selected booking
    console.log(`View passengers for booking ID: ${bookingId}`);
  };

  return (
    <div className="container-user">
      <h2>Bookings for User: {localStorage.getItem('selectedUser')}</h2>

      {error && <p className="error">{error}</p>}

      <div className=" .search-container-booking">
        <input
          type="text"
          placeholder="Search by Booking ID or Booking Date"
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      <div className="bookings-container">
        {bookings.length > 0 ? (
          <div>
            <h3>Bookings</h3>
            <ul className="bookings-list">
              {bookings.map((booking, index) => (
                <li className="booking-item" key={index}>
                  <div className="booking-details">
                    <p><strong>Booking ID:</strong> {booking.bookingId}</p>
                    <p><strong>Booking Date:</strong> {new Date(booking.bookingDate).toLocaleDateString()}</p>
                    <p><strong>Departure Date:</strong> {new Date(booking.departureDate).toLocaleDateString()}</p>
                    <p><strong>Train ID:</strong> {booking.trainId}</p>
                    <p><strong>Tier ID:</strong> {booking.tierId}</p>
                    <p><strong>Number of Seats:</strong> {booking.numberOfSeats}</p>
                    <p><strong>Total Fare:</strong> {booking.totalFare}</p>
                    <p><strong>Status:</strong> {booking.status}</p>
                    <div className="actions">
                      <button className="passengers-button" onClick={() => handleViewPassengers(booking.bookingId)}>Passengers</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p>No bookings found for this user.</p>
        )}
      </div>
    </div>
  );
};

export default BookingsByUser;
