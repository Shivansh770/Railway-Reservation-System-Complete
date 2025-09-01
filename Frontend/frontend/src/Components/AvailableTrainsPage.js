// AvailableTrainsPage.js

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './AvailableTrainsPage.css'; // CSS for styling

const AvailableTrainsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { sourceProp, destinationProp, trainsProp } = location.state || {};

  const [source, setSource] = useState(sourceProp || '');
  const [destination, setDestination] = useState(destinationProp || '');
  const [trains, setTrains] = useState(trainsProp || []);
  const [errorMessage, setErrorMessage] = useState('');
  const errorMessage2 = "No direct trains available between the source and destination.";

  useEffect(() => {
    setSource(sourceProp || '');
    setDestination(destinationProp || '');
    setTrains(trainsProp || []);
  }, [sourceProp, destinationProp, trainsProp]);

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get(`http://localhost:5033/api/Train/BySourceAndDestination/${source}/${destination}`);
      if (response.status >= 200 && response.status < 300) {
        const data = response.data;

        if (data.length === 0) {
          setErrorMessage('No trains available for the given source and destination.');
          setTrains([]);
        } else {
          setTrains(data);
          setErrorMessage('');
        }
      } else {
        throw new Error('Network response was not ok');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setErrorMessage('Failed to fetch trains. Please try again later.');
      setTrains([]);
    }
  };

  const handleSourceChange = (e) => {
    setSource(e.target.value);
  };

  const handleDestinationChange = (e) => {
    setDestination(e.target.value);
  };

  const handleSelectTrain = (train) => {
    localStorage.setItem('selectedTrainNumber', train.trainNumber);
    localStorage.setItem('sourceStation', train.sourceStation);
    localStorage.setItem('destinationStation', train.destinationStation);
    localStorage.setItem('departureTime', train.departureTime);
    localStorage.setItem('arrivalTime', train.arrivalTime);
    localStorage.setItem('trainName', train.trainName);

    navigate('/addbooking', { state: { train } });
  };

  const handleSwap = () => {
    const temp = source;
    setSource(destination);
    setDestination(temp);
  };

  return (
    <div className="available-trains-page">
      <div className="search-form">
        <form onSubmit={handleSearch}>
          <div className="input-group">
            <input type="text" value={source} onChange={handleSourceChange} placeholder="Source" />
          </div>
          <div className="arrow" onClick={handleSwap}>&harr;</div>
          <div className="input-group">
            <input type="text" value={destination} onChange={handleDestinationChange} placeholder="Destination" />
          </div>
          <button type="submit" className="search-button">Other Dates</button>
        </form>
      </div>
      <div className="available-trains-container">
        <div className="train-list">
          {errorMessage && <p className="error-message">{errorMessage}</p>}
          {trains.length === 0 ? (
            <div>{errorMessage2}</div>
          ) : (
            <>
              <h2>Available Trains</h2>
              {trains.map((train) => (
                <div key={train.trainId} className="train-item">
                  <div className="train-header">
                    <div className="train-name">
                      {train.trainName}
                    </div>
                    <div className="train-number">
                      ({train.trainNumber})
                    </div>
                  </div>
                  <div className="train-details">
                    <div className="station-details">
                    <div className="station">
                        <strong>{train.sourceStation}</strong> | Arrival Time: {new Date(train.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} | Arrival Date: {new Date(train.arrivalTime).toLocaleDateString()}
                      </div>
                      <div className="station">
                        <strong>{train.destinationStation}</strong> | Departure Time: {new Date(train.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} | Departure Date: {new Date(train.departureTime).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="train-classes">
                      {train.tiers && train.tiers.map(tier => (
                        <div key={tier.tierId} className="train-class">
                          {tier.className}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="train-actions">
                    <button className="book-now" onClick={() => handleSelectTrain(train)}>Book Now</button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AvailableTrainsPage;
