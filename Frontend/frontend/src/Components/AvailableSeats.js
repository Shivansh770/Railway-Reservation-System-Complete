import React, { useState } from 'react';
import axios from 'axios';

const AvailableSeats = () => {
  const [trainNumber, setTrainNumber] = useState('');
  const [availableSeats, setAvailableSeats] = useState(null); // Use null instead of []
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setTrainNumber(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (trainNumber.trim() === '') {
      setError('Please enter a train number');
      return;
    }

    try {
      const response = await axios.get(`http://localhost:5033/api/Train/GetAvailableSeatsByTrainNumber/${trainNumber}`);
      setAvailableSeats(response.data[trainNumber]);
      setError('');
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setError('Train Not Found');
      } else {
        setError('Error fetching available seats. Please try again.');
      }
      console.error('Error fetching available seats:', error.message);
      setAvailableSeats(null); // Reset availableSeats state on error
    }
  };

  return (
    <div>
      <h2>Check Available Seats</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Enter Train Number:
          <input
            type="text"
            value={trainNumber}
            onChange={handleInputChange}
            placeholder="Enter train number"
            required
          />
        </label>
        <button type="submit">Check Seats</button>
      </form>

      {error && <p className="error">{error}</p>}

      {availableSeats && (
        <div className="seat-list">
          <h3>Available Seats for Train Number: {trainNumber}</h3>
          <ul>
            {Object.entries(availableSeats).map(([className, availableCount]) => (
              <li key={className}>
                <strong>{className}:</strong> {availableCount}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AvailableSeats;
