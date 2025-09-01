import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Tickets.css";
import trainicon from './TrainIcon.png';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import QRCode from "qrcode.react";

const Tickets = () => {
  const [passengers, setPassengers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPassengers = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5033/api/Booking/GetPassengersByBookingId/${localStorage.getItem("bookingId")}`
        );

        if (response.status === 200) {
          setPassengers(response.data);
          setLoading(false);
        } else {
          setError("Failed to fetch passengers");
        }
      } catch (error) {
        console.error("Error fetching passengers:", error);
        setError("Failed to fetch passengers. Please try again.");
      }
    };

    fetchPassengers();
  }, []);

  const handleDownloadPDF = () => {
    const input = document.getElementById("ticket-container");
    if (!input) {
      console.error("Element with id 'ticket-container' not found.");
      return;
    }

    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save("tickets.pdf");
    });
  };

  if (loading) {
    return <div className="ticket-container">Loading...</div>;
  }

  if (error) {
    return <div className="ticket-container">Error: {error}</div>;
  }

  // Combine passenger details for QR code
  const combinedDetails = passengers.map(passenger => (
    `PNR: ${passenger.pnr}, Name: ${passenger.passengerName}, Age: ${passenger.age}, Gender: ${passenger.gender}`
  )).join("\n");

  return (
    <div className="ticket-container-main">
      <div className="ticket-container" id="ticket-container">
        <div className="ticket">
          <div className="ticket-header">
            <div className="logox">
              <img src={trainicon} alt="Logo" />
            </div>
            <div className="header-titlee">
              {/* <h4>𝓡𝓪𝓲𝓵 𝓡𝓮𝓼𝓮𝓻𝓿𝓮</h4> */}
            </div>
            <div className="header-text">
              <h1>Electronic Reservation Slip</h1>
            </div>
          </div>
          <div className="ticket-body">
            {passengers.map((passenger, index) => (
              <div key={passenger.passengerId} className="passenger-details">
                <div className="detail-row">
                  <span className="label">PNR Number:</span>
                  <span className="value">{passenger.pnr}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Train Number:</span>
                  <span className="value">{localStorage.getItem('selectedTrainNumber')}</span>
                </div>
                <div className="detail-row">
                  <span className="label">From:</span>
                  <span className="value">{localStorage.getItem('sourceStation')}</span>
                </div>
                <div className="detail-row">
                  <span className="label">To:</span>
                  <span className="value">{localStorage.getItem('destinationStation')}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Passenger Name:</span>
                  <span className="value">{passenger.passengerName}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Age:</span>
                  <span className="value">{passenger.age}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Gender:</span>
                  <span className="value">{passenger.gender}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Seat Number:</span>
                  <span className="value">{passenger.seatNumber}</span>
                </div>
                {index < passengers.length - 1 && <hr className="separator" />}
              </div>
            ))}
            {/* Display combined QR code */}
            <div className="qr-code">
              <QRCode value={combinedDetails} />
            </div>
          </div>
          <div className="ticket-footer">
            <button onClick={handleDownloadPDF}>Download Ticket</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tickets;
