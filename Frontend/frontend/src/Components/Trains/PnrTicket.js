import React, { useState, useRef } from 'react';
import axios from 'axios';
import './PnrTickets.css'; // Import CSS for styling
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import TrainIcon from './TrainIcon.png';

const PnrTicket = () => {
  const [pnr, setPnr] = useState('');
  const [passenger, setPassenger] = useState(null);
  const [booking, setBooking] = useState(null);
  const [train, setTrain] = useState(null); // State for train details
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const ticketRef = useRef(null); // Reference to the ticket container

  // Function to handle input change
  const handleInputChange = (event) => {
    setPnr(event.target.value);
  };

  // Function to fetch data from API
  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch passenger and booking data
      const response = await axios.get(`http://localhost:5033/api/Passenger/GetPassenger/${pnr}`);
      const { passengere, booking, train } = response.data; // Assuming "passengere" is a typo and should be "passenger"
      setPassenger(passengere); // Set passenger state with corrected data
      setBooking(booking);
      setTrain(train); // Set train details state
      setError(''); // Clear any previous error
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Error fetching data. Please try again.'); // Set error message
    } finally {
      setLoading(false);
    }
  };

  // Function to handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    fetchData();
  };

  // Function to download PDF
  const handleDownloadPDF = () => {
    const ticketElement = ticketRef.current;

    html2canvas(ticketElement).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210; // A4 size width
      const pageHeight = 295; // A4 size height

      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('ticket.pdf');
    });
  };

  return (
    <div className="ticket-wrapper">
      <div className="ticket-card" ref={ticketRef}>
        <div className="ticket-header">
          <img src={TrainIcon} alt="Logo" className="brand-logo" />
          <h3>Rail Reserve E-Ticket</h3>
        </div>
        <div className="ticket-body">
          <form onSubmit={handleSubmit}>
            <div className="content-section">
              <label className="label-name">
                Enter PNR:
                <input type="text" value={pnr} onChange={handleInputChange} className="data-value" />
              </label>
              <button type="submit" className="fetch-button">Search</button>
              <button type="button" className="pdf-button" onClick={handleDownloadPDF}>Print</button>
            </div>
          </form>
          {loading && <p>Loading...</p>}
          {error && <p className="error-message">{error}</p>}
          {passenger && (
            <div className="passenger-section">
              <h3>Passenger Information</h3>
              <div className="info-line">
                <div className="parameter">PNR:</div>
                <div className="detail-data">{passenger.pnr}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Name:</div>
                <div className="detail-data">{passenger.passengerName}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Age:</div>
                <div className="detail-data">{passenger.age}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Gender:</div>
                <div className="detail-data">{passenger.gender}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Seat Number:</div>
                <div className="detail-data">{passenger.seatNumber || 'Not assigned'}</div>
              </div>
            </div>
          )}
          {booking && (
            <div className="booking-section">
              <h3>Booking Information</h3>
              <div className="info-line">
                <div className="parameter">Booking ID:</div>
                <div className="detail-data">{booking.bookingId}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Booking Date:</div>
                <div className="detail-data">{new Date(booking.bookingDate).toLocaleDateString()}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Departure Date:</div>
                <div className="detail-data">{new Date(booking.departureDate).toLocaleDateString()}</div>
              </div>
            </div>
          )}
          {train && (
            <div className="train-section">
              <h3>Train Information</h3>
              <div className="info-line">
                <div className="parameter">Train Number:</div>
                <div className="detail-data">{train.trainNumber}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Train Name:</div>
                <div className="detail-data">{train.trainName}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Source Station:</div>
                <div className="detail-data">{train.sourceStation}</div>
              </div>
              <div className="info-line">
                <div className="parameter">Destination Station:</div>
                <div className="detail-data">{train.destinationStation}</div>
              </div>
            </div>
          )}
        </div>
        <div className="ticket-footer">
          <p>Rail Reserve &copy;</p>
        </div>
      </div>
    </div>
  );
};

export default PnrTicket;
