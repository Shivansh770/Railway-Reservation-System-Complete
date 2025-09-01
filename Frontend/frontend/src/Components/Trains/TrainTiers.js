import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './TrainsTiers.css';
import { useNavigate } from 'react-router-dom';

const TrainTiers = ({ trainId }) => {
  const [fetchedTiers, setFetchedTiers] = useState([]);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const getTiersByTrainId = async () => {
      try {
        const response = await axios.get(`http://localhost:5033/Tier/GetTiersByTrainId/${localStorage.getItem('trainId')}`);
        console.log('Tiers fetched:', response.data);
        setFetchedTiers(response.data);
        setError('');
      } catch (error) {
        console.error('Error fetching tiers:', error.message);
        setError('Error fetching tiers. Please try again.');
      }
    };

    getTiersByTrainId();
  }, [trainId]);

  const handleEdit = (tierId) => {
    const index = fetchedTiers.findIndex(tier => tier.tierId === tierId);
    if (index !== -1) {
      const updatedTiers = [...fetchedTiers];
      updatedTiers[index].editMode = true;
      setFetchedTiers(updatedTiers);
    }
  };

  const handleSaveEdit = async (tierId) => {
    try {
      const editedTier = fetchedTiers.find(tier => tier.tierId === tierId);
      if (!editedTier) {
        console.error('Edited tier not found');
        return;
      }

      const response = await axios.put(`http://localhost:5033/Tier/UpdateTier/${tierId}`, editedTier);
      if (response.status === 200) {
        const updatedTiers = fetchedTiers.map(tier => {
          if (tier.tierId === tierId) {
            return { ...tier, editMode: false };
          }
          return tier;
        });
        setFetchedTiers(updatedTiers);
        console.log('Tier updated successfully');
      } else {
        console.error('Failed to update tier');
      }
    } catch (error) {
      console.error('Error updating tier:', error.message);
    }
  };

  const handleCancelEdit = (tierId) => {
    const index = fetchedTiers.findIndex(tier => tier.tierId === tierId);
    if (index !== -1) {
      const updatedTiers = [...fetchedTiers];
      updatedTiers[index].editMode = false;
      setFetchedTiers(updatedTiers);
    }
  };

  const handleAddTier = () => {
    navigate('/addtier');
    console.log('Add Tier functionality to be implemented');
  };

  const handleChange = (e, tierId) => {
    const { name, value } = e.target;
    const index = fetchedTiers.findIndex(tier => tier.tierId === tierId);
    if (index !== -1) {
      const updatedTiers = [...fetchedTiers];
      updatedTiers[index][name] = value;
      setFetchedTiers(updatedTiers);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredTiers = fetchedTiers.filter(tier => {
    return tier.className.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="container1">
      <h2>Tiers for Train ID: {localStorage.trainId}</h2>

      {error && <p className="error">{error}</p>}

      <div className="search-container2">
        <input
          type="text"
          placeholder="Search by Class Name"
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
        <button className="add-tier-button12" onClick={handleAddTier}>Add Tier</button>
      </div>

      <div className="fetched-tiers-container">
        {filteredTiers.length > 0 ? (
          <div>
            <h3>Fetched Tiers</h3>
            <ul className="train-list">
              {filteredTiers.map((tier, index) => (
                <li className="train-item" key={index}>
                  <div className="train-details">
                    <p><strong>Class Name:</strong> {tier.editMode ? (
                      <input
                        type="text"
                        name="className"
                        value={tier.className}
                        onChange={(e) => handleChange(e, tier.tierId)}
                      />
                    ) : (
                      tier.className
                    )}</p>
                    <p><strong>Description:</strong> {tier.editMode ? (
                      <input
                        type="text"
                        name="description"
                        value={tier.description}
                        onChange={(e) => handleChange(e, tier.tierId)}
                      />
                    ) : (
                      tier.description
                    )}</p>
                    <p><strong>Fare:</strong> {tier.editMode ? (
                      <input
                        type="text"
                        name="fare"
                        value={tier.fare}
                        onChange={(e) => handleChange(e, tier.tierId)}
                      />
                    ) : (
                      tier.fare
                    )}</p>
                    <p><strong>Total Seats:</strong> {tier.editMode ? (
                      <input
                        type="text"
                        name="totalSeats"
                        value={tier.totalSeats}
                        onChange={(e) => handleChange(e, tier.tierId)}
                      />
                    ) : (
                      tier.totalSeats
                    )}</p>
                    <div className="actions-tiers">
                      {tier.editMode ? (
                        <>
                          <button className="save-button" onClick={() => handleSaveEdit(tier.tierId)}>Save</button>
                          <button className="cancel-button" onClick={() => handleCancelEdit(tier.tierId)}>Cancel</button>
                        </>
                      ) : (
                        <button className="edit-button" onClick={() => handleEdit(tier.tierId)}>Edit</button>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p>No tiers found for this train ID.</p>
        )}
      </div>
    </div>
  );
};

export default TrainTiers;
