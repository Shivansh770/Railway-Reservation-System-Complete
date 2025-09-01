// GetBookings.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import UserProfile from "./UserProfile"; // Import UserProfile component for navigation
import "./GetBookingDetails.css";
import { useNavigate } from "react-router-dom";

const GetBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5033/api/Booking/GetAllBookingsByUsername/${localStorage.getItem(
            "username"
          )}`
        );

        if (response.status === 200) {
          setBookings(response.data); // Store fetched bookings
          setErrorMessage(""); // Clear any previous error message
        } else {
          setBookings([]); // Reset bookings in case of failure
          setErrorMessage("Failed to fetch bookings"); // Set error message
        }
      } catch (error) {
        console.error("Error fetching bookings:", error);
        setBookings([]); // Reset bookings on error
        setErrorMessage("Failed to fetch bookings. Please try again."); // Set error message
      }
    };

    fetchBookings(); // Fetch bookings on component mount
  }, []); // Empty dependency array ensures useEffect runs only once

  const handleCancelBooking = async (bookingId) => {
    try {
      alert("Are you sure you want to cancel this booking?");
      const response = await axios.delete(
        `http://localhost:5033/api/Booking/DeleteBooking/${bookingId}`
      );
      if (response.status === 200) {
        // Update state to remove the canceled booking
        setBookings((prevBookings) =>
          prevBookings.filter((booking) => booking.id !== bookingId)
        );
        // alert("Booking cancelled successfully");
        navigate("/refund");

        console.log(`Booking ${bookingId} cancelled successfully`);
      } else {
        console.log(`Failed to cancel booking ${bookingId}`);
      }
    } catch (error) {
      console.error("Error cancelling booking:", error);
      // Handle error
    }
  };

  // Function to check if departure date is more than 3 days from today
  const isCancellationAllowed = (departureDate) => {
    const today = new Date();
    const departure = new Date(departureDate);
    const differenceInTime = departure.getTime() - today.getTime();
    const differenceInDays = differenceInTime / (1000 * 3600 * 24);
    return differenceInDays > 3;
  };

  // Sort bookings by booking date from latest to earliest
  bookings.sort(
    (a, b) => new Date(b.bookingDate) - new Date(a.bookingDate)
  );

  return (
    <div className="containerbg">
      <UserProfile />

      <div className="bookings-list">
        {bookings.length > 0 ? (
          bookings.map((booking, index) => (
            <div key={index} className="booking-item">
              <div className="booking-details">
                <p>
                  <strong>Booking Date:</strong> {booking.bookingDate}
                </p>
                <p>
                  <strong>Number of Seats:</strong> {booking.nuuberOfSeats}
                </p>
                <p>
                  <strong>Amount Paid:</strong> {booking.totalFare.toFixed(2)}
                </p>
              </div>
              {isCancellationAllowed(booking.departureDate) ? (
                <button
                  className="cancel-button-booking "
                  onClick={() => handleCancelBooking(booking.bookingId)}
                >
                  Cancel
                </button>
              ) : (
                <button className="cancel-button-booking2 " disabled>
                  Cancel
                </button>
              )}
            </div>
          ))
        ) : (
          <p>No bookings found.</p>
        )}
      </div>
    </div>
  );
};

export default GetBookings;
