import React from 'react';
import './TrainTicket.css'; // Import CSS file for styling

const TrainTicket = () => {
  return (
    <div className="ticket-container">
      <div className="ticket">
        <div className="ticket-header">
          <div className="logo">
            <img src="https://www.irctc.co.in/nget/assets/images/logo.png" alt="IRCTC Logo" />
          </div>
          <div className="header-text">
            <h1>Electronic Reservation Slip</h1>
          </div>
        </div>
        <div className="ticket-body">
          <div className="detail-row">
            <span className="label">PNR Number:</span>
            <span className="value">1234567890</span>
          </div>
          <div className="detail-row">
            <span className="label">Train Number:</span>
            <span className="value">12345</span>
          </div>
          <div className="detail-row">
            <span className="label">From:</span>
            <span className="value">New York</span>
          </div>
          <div className="detail-row">
            <span className="label">To:</span>
            <span className="value">Los Angeles</span>
          </div>
          <div className="detail-row">
            <span className="label">Date:</span>
            <span className="value">16-07-2024</span>
          </div>
          <div className="detail-row">
            <span className="label">Departure Time:</span>
            <span className="value">10:00 AM</span>
          </div>
          <div className="detail-row">
            <span className="label">Class:</span>
            <span className="value">First Class</span>
          </div>
          <div className="detail-row">
            <span className="label">Passenger Name:</span>
            <span className="value">John Doe</span>
          </div>
          <div className="qr-code">
            <img src="https://via.placeholder.com/100x100.png?text=QR+Code" alt="QR Code" />
          </div>
        </div>
        <div className="ticket-footer">
          <button onClick={() => window.print()}>Print Ticket</button>
        </div>
      </div>
    </div>
  );
};

export default TrainTicket;
