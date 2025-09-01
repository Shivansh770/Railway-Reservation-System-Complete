import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './PassengerListTrain.css'; // Import the CSS file for styling

const PassengerListTrain = () => {
  const [trainNumber, setTrainNumber] = useState('');
  const [passengers, setPassengers] = useState([]);
  const [filteredPassengers, setFilteredPassengers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchPassengers = async (trainNumber) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5033/api/Passenger/GetPassengersByTrainNumber/${trainNumber}`);
      setPassengers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Error fetching data. Please try again later.');
      setLoading(false);
    }
  };

  useEffect(() => {
    setFilteredPassengers(
      passengers.filter(passenger =>
        passenger.passengerName.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, passengers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchPassengers(trainNumber);
  };

  return (
    <div className="passenger-list-container">
      <h2>Passenger List</h2>
      <form onSubmit={handleSubmit} className='passenger-form-list'>
        <label>
          Enter Train Number:
          <div className='trainNumberInput-passenger'>
          <input
            type="text"
            value={trainNumber}
            onChange={(e) => setTrainNumber(e.target.value)}
            required
          />
          </div>
        </label>
        <button type="submit">Fetch Passengers</button>
      </form>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by passenger name"
          value={searchTerm}
          className='search-input-train-list'
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading && <p className="loading-text">Loading...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="passenger-list">
        {filteredPassengers.map(passenger => (
          <div key={passenger.passengerId} className="passenger-card">
            <h3>{passenger.passengerName}</h3>
            <p><strong>Passenger ID:</strong> {passenger.passengerId}</p>
            <p><strong>Age:</strong> {passenger.age}</p>
            <p><strong>Gender:</strong> {passenger.gender}</p>
            <p><strong>Seat Number:</strong> {passenger.seatNumber}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PassengerListTrain;
