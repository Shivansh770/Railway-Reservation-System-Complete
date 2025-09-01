import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrashAlt } from '@fortawesome/free-solid-svg-icons';
import './GetallTrains.css';

const GetAllTrains = () => {
  const [trains, setTrains] = useState([]);
  const [filteredTrains, setFilteredTrains] = useState([]);
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const navigate = useNavigate();
  const [editedTrain, setEditedTrain] = useState({
    trainId: null,
    trainNumber: '',
    trainName: '',
    sourceStation: '',
    destinationStation: '',
    departureTime: '',
    arrivalTime: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTrainId, setSelectedTrainId] = useState(null);
  const [showTiers, setShowTiers] = useState(false);

  useEffect(() => {
    const fetchTrains = async () => {
      try {
        const response = await axios.get('http://localhost:5033/api/Train/GetAllTrains');
        setTrains(response.data);
        setFilteredTrains(response.data);
      } catch (error) {
        setError('Error fetching trains. Please try again.');
        console.error('Error fetching trains:', error.message);
      }
    };

    fetchTrains();
  }, []);

  const handleDelete = async (trainId) => {
    try {
      if (window.confirm('Are you sure you want to delete this train?')) {
        const response = await axios.delete(`http://localhost:5033/api/Train/RemoveTrain/${trainId}`);
        if (response.status === 200) {
          setTrains(trains.filter(train => train.trainId !== trainId));
          setFilteredTrains(filteredTrains.filter(train => train.trainId !== trainId));
          alert('Train deleted successfully');
        } else {
          console.error('Failed to delete train');
        }
      }
    } catch (error) {
      console.error('Error deleting train:', error.message);
    }
  };

  const handleEdit = (train) => {
    setEditMode(true);
    setEditedTrain({
      trainId: train.trainId,
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      sourceStation: train.sourceStation,
      destinationStation: train.destinationStation,
      departureTime: train.departureTime,
      arrivalTime: train.arrivalTime
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedTrain(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleUpdate = async () => {
    try {
      const response = await axios.put(`http://localhost:5033/api/Train/UpdateTrain/${editedTrain.trainId}`, editedTrain);
      if (response.status === 200) {
        const updatedTrains = trains.map(train => {
          if (train.trainId === editedTrain.trainId) {
            return {
              ...train,
              trainNumber: editedTrain.trainNumber,
              trainName: editedTrain.trainName,
              sourceStation: editedTrain.sourceStation,
              destinationStation: editedTrain.destinationStation,
              departureTime: editedTrain.departureTime,
              arrivalTime: editedTrain.arrivalTime
            };
          }
          return train;
        });
        setTrains(updatedTrains);
        setFilteredTrains(updatedTrains);
        setEditMode(false);
        alert('Train updated successfully');
      } else {
        console.error('Failed to update train');
      }
    } catch (error) {
      console.error('Error updating train:', error.message);
    }
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditedTrain({
      trainId: null,
      trainNumber: '',
      trainName: '',
      sourceStation: '',
      destinationStation: '',
      departureTime: '',
      arrivalTime: ''
    });
  };

  const handleSearch = (e) => {
    const searchTerm = e.target.value;
    setSearchTerm(searchTerm);
    if (searchTerm.trim() === '') {
      setFilteredTrains(trains);
    } else {
      const filtered = trains.filter(train =>
        train.trainNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        train.trainName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTrains(filtered);
    }
  };

  const handleFetchTiers = async (trainId) => {
    try {
      setSelectedTrainId(trainId);

      localStorage.setItem('trainId', trainId);
      navigate(`/trainstiers/${trainId}`);
    } catch (error) {
      console.error('Error fetching tiers:', error.message);
    }
  };

  return (
    <div className='getall-trains-container'>
      <div className="train-list-container">
        <h2>Train List</h2>

        {error && <p className="error-message">{error}</p>}

        <div className="search-container">
          <input
            type="text"
            placeholder="Search by Train Number or Train Name"
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
          <div className="add-train-button-container">
            <button className="add-train-button" onClick={() => navigate('/addtrain')}>New Train</button>
          </div>
        </div>

        <div className="train-items">
          <div className="train-coaches">
            <div className="train-details-box">
              {filteredTrains.map(train => (
                <div key={train.trainId} className="train-item">
                  <div className="train-details">
                    {!editMode || editedTrain.trainId !== train.trainId ? (
                      <>
                        <div className="train-detail">
                          <p><strong>{train.trainName} ({train.trainNumber})</strong></p>
                          <p>{train.sourceStation} | {train.departureTime} | &harr;  {train.destinationStation} | {train.arrivalTime.split('T')}</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <label>Train Number:</label>
                        <input type="text" name="trainNumber" value={editedTrain.trainNumber} onChange={handleInputChange} /><br />
                        <label>Train Name:</label>
                        <input type="text" name="trainName" value={editedTrain.trainName} onChange={handleInputChange} /><br />
                        <label>Source Station:</label>
                        <input type="text" name="sourceStation" value={editedTrain.sourceStation} onChange={handleInputChange} /><br />
                        <label>Destination Station:</label>
                        <input type="text" name="destinationStation" value={editedTrain.destinationStation} onChange={handleInputChange} /><br />
                        <label>Departure Time:</label>
                        <input type="datetime-local" name="departureTime" value={editedTrain.departureTime} onChange={handleInputChange} /><br />
                        <label>Arrival Time:</label>
                        <input type="datetime-local" name="arrivalTime" value={editedTrain.arrivalTime} onChange={handleInputChange} /><br />
                      </>
                    )}
                  </div>
                  <div className="actions">
                    <FontAwesomeIcon icon={faTrashAlt} className="delete-icon" onClick={() => handleDelete(train.trainId)} />
                    {!editMode ? (
                      <FontAwesomeIcon icon={faEdit} className="edit-icon" onClick={() => handleEdit(train)} />
                    ) : (
                      <>
                        <button onClick={handleUpdate} className="update-button">Update</button>
                        <button onClick={handleCancelEdit} className="cancel-button">Cancel</button>
                      </>
                    )}
                    <button className="fetch-tiers-button" onClick={() => handleFetchTiers(train.trainId)}>Fetch Tiers</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* {showTiers && selectedTrainId && (
          <TrainTiers trainId={selectedTrainId} />
        )} */}
      </div>
    </div>
  );
};

export default GetAllTrains;
