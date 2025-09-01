import React, { useState } from 'react';
import axios from 'axios';

const TrainDelete = () => {
  const [trainId, setTrainId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setTrainId(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.delete(`http://your-api-url/RemoveTrain/${trainId}`);
      console.log('Train deleted:', response.data);
      setMessage('Train deleted successfully.');
      setError('');
    } catch (error) {
      if (error.response && error.response.data) {
        setError(error.response.data);
        console.error('Error deleting train:', error.response.data);
      } else {
        setError('Something went wrong. Please try again.');
        console.error('Error deleting train:', error.message);
      }
      setMessage('');
    }
  };

  return (
    <div className="container">
      <h2>Delete Train</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Train ID:
          <input
            type="number"
            value={trainId}
            onChange={handleChange}
            required
          />
        </label>
        <button type="submit">Delete Train</button>
      </form>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default TrainDelete;
