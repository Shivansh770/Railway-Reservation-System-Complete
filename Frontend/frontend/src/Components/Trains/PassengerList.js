import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PassengerList.css'; // Import CSS file for styling

const PassengerList = ({ bookingId }) => {
  const [passengers, setPassengers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPassengers = async () => {
      try {
        const response = await axios.get(`http://localhost:5033/api/Booking/GetPassengersByBookingId/${localStorage.getItem('selectedBooking')}`);
        setPassengers(response.data);
        setError('');
      } catch (error) {
        console.error('Error fetching passengers:', error);
        setError('Failed to fetch passengers. Please try again.');
      }
    };

    fetchPassengers();
  }, [bookingId]);

  return (
    <div className="passenger-list-container">
      <h3>Passengers for Booking ID: {localStorage.getItem('selectedBooking')}</h3>

      {error && <p className="error">{error}</p>}

      <ul className="passenger-list">
        {passengers.map((passenger, index) => (
          <li className="passenger-item" key={index}>
            <div className="passenger-details">
              <p><strong>Passenger ID:</strong> {passenger.passengerId}</p>
              <p><strong>Passenger Name:</strong> {passenger.passengerName}</p>
              <p><strong>Age:</strong> {passenger.age}</p>
              <p><strong>Gender:</strong> {passenger.gender}</p>
              <p><strong>PNR:</strong> {passenger.pnr}</p>
              <p><strong>Seat Number:</strong> {passenger.seatNumber}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PassengerList;
