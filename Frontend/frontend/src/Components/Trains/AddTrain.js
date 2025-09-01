import React, { useState } from 'react';
import axios from 'axios';
import './AddTrain.css'; // Import CSS file
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const TrainForm = () => {
  const navigate = useNavigate();

  const [train, setTrain] = useState({
    trainNumber: '',
    trainName: '',
    sourceStation: '',
    destinationStation: '',
    departureTime: '',
    arrivalTime: ''
  });

  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrain({ ...train, [name]: value });
  };

  const validateForm = () => {
    const errors = {};

    if (!train.trainNumber.trim()) {
      errors.trainNumber = 'Train Number is required';
    }
    if (!train.trainName.trim()) {
      errors.trainName = 'Train Name is required';
    }
    if (!train.sourceStation.trim()) {
      errors.sourceStation = 'Source Station is required';
    }
    if (!train.destinationStation.trim()) {
      errors.destinationStation = 'Destination Station is required';
    }
    if (!train.departureTime) {
      errors.departureTime = 'Departure Time is required';
    }
    if (!train.arrivalTime) {
      errors.arrivalTime = 'Arrival Time is required';
    }
    if (train.departureTime && train.arrivalTime) {
      const departureTime = new Date(train.departureTime);
      const arrivalTime = new Date(train.arrivalTime);
      const currentDate = new Date();

      if (departureTime <= currentDate) {
        errors.departureTime = 'Departure Time must be later than the current time';
      }
      if (arrivalTime <= currentDate) {
        errors.arrivalTime = 'Arrival Time must be later than the current time';
      }
      if (arrivalTime >= departureTime) {
        errors.arrivalTime = 'Arrival Time must be earlier than Departure Time';
      }
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setTimeout(() => {
        setErrors({});
      }, 3000); // Clear errors after 3 seconds
      return;
    }

    try {
      const response = await axios.post('http://localhost:5033/api/Train/AddTrain', train);
      if (response.status === 200) {
        toast.success('Train added successfully');
        setTrain({
          trainNumber: '',
          trainName: '',
          sourceStation: '',
          destinationStation: '',
          departureTime: '',
          arrivalTime: ''
        });
        setErrorMessage('');
        localStorage.setItem('trainId', response.data.trainId);
        navigate('/trainstiers/' + localStorage.getItem('trainId'));
      } else {
        console.error('Error adding train:', response.data);
        setErrorMessage('Failed to add train. Please try again.');
      }
    } catch (error) {
      console.error('Error adding train:', error);
      setErrorMessage('Failed to add train. Please try again.');
    }
  };

  return (
    <div className="train-form-container">
      <div className="train-form-content">
        <div className="train-form-image"></div>
        <form className="train-form" onSubmit={handleSubmit}>
          <h2>Add Train</h2>
          {errorMessage && <p className="train-error-message">{errorMessage}</p>}
          <div className="train-input-field">
            <input
              type="text"
              id="trainNumber"
              name="trainNumber"
              value={train.trainNumber}
              onChange={handleChange}
              required
              placeholder="Enter train number"
            />
            {errors.trainNumber && <span className="error">{errors.trainNumber}</span>}
          </div>
          <div className="train-input-field">
            <input
              type="text"
              id="trainName"
              name="trainName"
              value={train.trainName}
              onChange={handleChange}
              required
              placeholder="Enter train name"
            />
            {errors.trainName && <span className="error">{errors.trainName}</span>}
          </div>
          <div className="train-input-field">
            <input
              type="text"
              id="sourceStation"
              name="sourceStation"
              value={train.sourceStation}
              onChange={handleChange}
              required
              placeholder="Enter source station"
            />
            {errors.sourceStation && <span className="error">{errors.sourceStation}</span>}
          </div>
          <div className="train-input-field">
            <input
              type="text"
              id="destinationStation"
              name="destinationStation"
              value={train.destinationStation}
              onChange={handleChange}
              required
              placeholder="Enter destination station"
            />
            {errors.destinationStation && <span className="error">{errors.destinationStation}</span>}
          </div>
          <div className="train-input-field">
            <label htmlFor="departureTime">Departure Time</label>
            <input
              type="datetime-local"
              id="departureTime"
              name="departureTime"
              value={train.departureTime}
              onChange={handleChange}
              required
            />
            {errors.departureTime && <span className="error">{errors.departureTime}</span>}
          </div>
          <div className="train-input-field">
            <label htmlFor="arrivalTime">Arrival Time</label>
            <input
              type="datetime-local"
              id="arrivalTime"
              name="arrivalTime"
              value={train.arrivalTime}
              onChange={handleChange}
              required
            />
            {errors.arrivalTime && <span className="error">{errors.arrivalTime}</span>}
          </div>
          <button type="submit" className="train-button">
            <span>Save</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default TrainForm;
