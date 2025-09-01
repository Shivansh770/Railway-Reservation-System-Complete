import React, { useState } from 'react';
import axios from 'axios';
import './AddTier.css'; // Import the CSS file with styles
import { useNavigate } from 'react-router-dom';

const AddTier = () => {
  const [tier, setTier] = useState({
    className: '',
    description: '',
    fare: '',
    totalSeats: ''
  });

  const navigate = useNavigate();

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTier(prevTier => ({
      ...prevTier,
      [name]: value
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (!tier.className.trim()) {
      errors.className = 'Class Name is required';
    }
    if (!tier.fare.trim()) {
      errors.fare = 'Fare is required';
    } else if (isNaN(tier.fare) || tier.fare < 1 || tier.fare > 10000) {
      errors.fare = 'Fare must be a number between 1 and 10000';
    }
    if (!tier.totalSeats.trim()) {
      errors.totalSeats = 'Total Seats are required';
    } else if (isNaN(tier.totalSeats) || tier.totalSeats < 1) {
      errors.totalSeats = 'Total Seats must be a positive number';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    try {
      const response = await axios.post(`http://localhost:5033/Tier/AddTiers/${localStorage.getItem('trainId')}`, tier);
      if (response.status === 200) {
        alert('Tier added successfully');
        navigate('/trainstiers/' + localStorage.getItem('trainId'));
      }
      // Optionally handle success (e.g., show success message)
    } catch (error) {
      console.error('Error adding tier:', error.message);
      // Optionally handle error (e.g., show error message)
    }
  };

  return (
    <div className="tier-form-container">
      <h2>Add Tier</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-field">
          <label htmlFor="className" className={tier.className ? 'active' : ''}>Class Name</label>
          <input
            type="text"
            id="className"
            name="className"
            value={tier.className}
            onChange={handleChange}
            onFocus={(e) => e.target.previousElementSibling.classList.add('active')}
            onBlur={(e) => !e.target.value && e.target.previousElementSibling.classList.remove('active')}
            required
          />
          <span className="focus-border"></span>
          {errors.className && <span className="error">{errors.className}</span>}
        </div>
        <div className="input-field">
          <label htmlFor="description" className={tier.description ? 'active' : ''}>Description</label>
          <input
            type="text"
            id="description"
            name="description"
            value={tier.description}
            onChange={handleChange}
          />
          <span className="focus-border"></span>
          {/* No validation required for description */}
        </div>
        <div className="input-field">
          <label htmlFor="fare" className={tier.fare ? 'active' : ''}>Fare</label>
          <input
            type="number"
            id="fare"
            name="fare"
            value={tier.fare}
            onChange={handleChange}
            onFocus={(e) => e.target.previousElementSibling.classList.add('active')}
            onBlur={(e) => !e.target.value && e.target.previousElementSibling.classList.remove('active')}
            required
          />
          <span className="focus-border"></span>
          {errors.fare && <span className="error">{errors.fare}</span>}
        </div>
        <div className="input-field">
          <label htmlFor="totalSeats" className={tier.totalSeats ? 'active' : ''}>Total Seats</label>
          <input
            type="number"
            id="totalSeats"
            name="totalSeats"
            value={tier.totalSeats}
            onChange={handleChange}
            onFocus={(e) => e.target.previousElementSibling.classList.add('active')}
            onBlur={(e) => !e.target.value && e.target.previousElementSibling.classList.remove('active')}
            required
          />
          <span className="focus-border"></span>
          {errors.totalSeats && <span className="error">{errors.totalSeats}</span>}
        </div>
        <button type="submit" className='add-tier-button'><span>Add Tier</span></button>
      </form>
    </div>
  );
};

export default AddTier;
