import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";
import trainIcon from "./image.jpg";
import { faMapMarker } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Footer from "./Footer";

const Home = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [trains, setTrains] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [sourceSuggestions, setSourceSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const navigate = useNavigate();

  const fetchSuggestions = async (query, type) => {
    try {
      const response = await axios.get(
        `http://localhost:5033/api/Train/GetStations/${query}`
      );
      if (type === "source") {
        setSourceSuggestions(response.data);
      } else {
        setDestinationSuggestions(response.data);
      }
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  const handleSourceChange = (e) => {
    const value = e.target.value;
    setSource(value);
    if (value.length > 1) {
      fetchSuggestions(value, "source");
    } else {
      setSourceSuggestions([]);
    }
  };

  const handleDestinationChange = (e) => {
    const value = e.target.value;
    setDestination(value);
    if (value.length > 1) {
      fetchSuggestions(value, "destination");
    } else {
      setDestinationSuggestions([]);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Get the current date in the format yyyy-mm-dd
    const currentDate = new Date().toISOString().split("T")[0];

    // Format date to yyyy-mm-dd
    const formattedDate = date.split("T")[0];

    try {
      // Check if the selected date is earlier than the current date
      if (formattedDate < currentDate) {
        setErrorMessage("Selected date cannot be earlier than today.");
        setTrains([]);
        return;
      }

      const responseByDate = await axios.get(
        `http://localhost:5033/api/Train/GetTrainByDate/${formattedDate}/${source}/${destination}`
      );
      if (responseByDate.data.length === 0) {
        setErrorMessage(
          "No trains available for the given source, destination, and date."
        );
        setTrains([]);
      } else {
        setTrains(responseByDate.data);
      }

      const response = await axios.get(
        `http://localhost:5033/api/Train/GetTrainByDate/${formattedDate}/${source}/${destination}`
      );
      if (response.data.length === 0) {
        setErrorMessage(
          "No direct trains available between the source and destination for this date."
        );
        setTrains([]);
        // Navigate to AvailableTrainsPage with error message
        navigate("/availabletrains", {
          state: {
            sourceProp: source,
            destinationProp: destination,
            errorMessage:
              "No direct trains available between the source and destination.",
          },
        });
      } else {
        setTrains(response.data);
        setErrorMessage("");

        // Navigate to AvailableTrainsPage with state
        navigate("/availabletrains", {
          state: {
            sourceProp: source,
            destinationProp: destination,
            trainsProp: response.data, // Use response.data here
          },
        });
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setErrorMessage(error.response.data);
      } else {
        setErrorMessage("Failed to fetch trains. Please try again later.");
      }
      setTrains([]);
    }
  };

  const handleSuggestionClick = (suggestion, type) => {
    if (type === "source") {
      setSource(suggestion);
      setSourceSuggestions([]);
    } else {
      setDestination(suggestion);
      setDestinationSuggestions([]);
    }
  };

  return (
    <div className="home-container">
      <div className="image-container">
        <img src={trainIcon} alt="Train" className="home-image" />
        <div className="info-container">
          <Link to="/pnrticket" className="pnr">
            <div className="info-buttons">
              <button className="buttonx">E-Tickets</button>
            </div>
          </Link>
          <div className="quote">"Explore the journey with us."</div>
          <div className="source-destination"></div>
          <form onSubmit={handleSubmit} className="form-container">
            <div className="input-container12">
              <span className="arrow-icon">➤</span>{" "}
              {/* Unicode for the arrow */}
              <input
                type="text"
                value={source}
                onChange={handleSourceChange}
                required
                placeholder="Source station"
              />
              {sourceSuggestions.length > 0 && (
                <ul className="suggestions-list">
                  {sourceSuggestions.map((suggestion, index) => (
                    <li
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion, "source")}
                    >
                      {suggestion}
                    </li>
                  ))}
                </ul>
              )}
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="Date"
                className="additional-info-input"
                required
                min={new Date().toISOString().split("T")[0]} // Set min attribute to today's date
              />
            </div>
            <div className="input-container12">
              <FontAwesomeIcon
                icon={faMapMarker}
                className="location-icon"
              />
              <input
                type="text"
                value={destination}
                onChange={handleDestinationChange}
                required
                placeholder="Destination station"
              />
              {destinationSuggestions.length > 0 && (
                <ul className="suggestions-list">
                  {destinationSuggestions.map((suggestion, index) => (
                    <li
                      key={index}
                      onClick={() =>
                        handleSuggestionClick(suggestion, "destination")
                      }
                    >
                      {suggestion}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="button-container1">
              <button type="submit" className="buttonv">
                Search Trains
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* New Footer Section */}
      <div className="footer">
        <h2>
          Have you not found the right one? Find a service suitable for you
          here.
        </h2>
        <div className="service-links">
          <Link to="/flights" className="service-link">
            <div className="service-icon">
              <i className="fa fa-plane"></i>
            </div>
            <div className="service-name">FLIGHTS</div>
          </Link>
          <Link to="/hotels" className="service-link">
            <div className="service-icon">
              <i className="fa fa-hotel"></i>
            </div>
            <div className="service-name">HOTELS</div>
          </Link>
          <Link to="/rail-drishti" className="service-link">
            <div className="service-icon">
              <i className="fa fa-chart-line"></i>
            </div>
            <div className="service-name">RAIL DRISHTI</div>
          </Link>
          <Link to="/e-catering" className="service-link">
            <div className="service-icon">
              <i className="fa fa-utensils"></i>
            </div>
            <div className="service-name">E-CATERING</div>
          </Link>
          <Link to="/bus" className="service-link">
            <div className="service-icon">
              <i className="fa fa-bus"></i>
            </div>
            <div className="service-name">BUS</div>
          </Link>
          <Link to="/holiday-packages" className="service-link">
            <div className="service-icon">
              <i className="fa fa-umbrella-beach"></i>
            </div>
            <div className="service-name">HOLIDAY PACKAGES</div>
          </Link>
          <Link to="/tourist-train" className="service-link">
            <div className="service-icon">
              <i className="fa fa-train"></i>
            </div>
            <div className="service-name">TOURIST TRAIN</div>
          </Link>
          <Link to="/hill-railways" className="service-link">
            <div className="service-icon">
              <i className="fa fa-mountain"></i>
            </div>
            <div className="service-name">HILL RAILWAYS</div>
          </Link>
          <Link to="/charter-train" className="service-link">
            <div className="service-icon">
              <i className="fa fa-train-subway"></i>
            </div>
            <div className="service-name">CHARTER TRAIN</div>
          </Link>
          <Link to="/gallery" className="service-link">
            <div className="service-icon">
              <i className="fa fa-images"></i>
            </div>
            <div className="service-name">GALLERY</div>
          </Link>
        </div>
      </div>

      {/* Original Footer Component */}
      <Footer />
    </div>
  );
};

export default Home;
