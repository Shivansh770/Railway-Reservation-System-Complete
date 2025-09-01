// App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Headre";
import HeaderAdmin from "./Components/Trains/HeaderAdmin";
import "./App.css";
import Home from "./Components/Home";
import Login from "./Components/Login";
import AddUser from "./Components/Adduser";
import AddBooking from "./Components/AddBooking";
import UserProfile from "./Components/UserProfile";
import Logout from "./Components/Logout";
import DeleteUser from "./Components/DeleteUser";
import GetUserDetails from "./Components/getUserDetails";
import GetBookings from "./Components/GetBookings";
import UpiPayment from "./Components/Payment";
import Tickets from "./Components/Tickets";
import AddTrain from "./Components/Trains/AddTrain";
import AddTier from "./Components/Trains/AddTier";
import DeleteTrain from "./Components/Trains/DeleteTrain";
import GetAllTrains from "./Components/Trains/GetAllTrains";
import GetAllUsers from "./Components/Trains/GetAllUsers";
import TrainTiers from "./Components/Trains/TrainTiers";
import AdminHomePage from "./Components/AdminHomePage";
import BookingsByUser from "./Components/Trains/BookingsByUser";
import PassengerList from "./Components/Trains/PassengerList";
import PnrTicket from "./Components/Trains/PnrTicket";
import PassengerListTrain from "./Components/Trains/PassengerListTrain";
import PaymentSuccess from "./Components/PaymentSuccess";
import UpdatePassword from "./Components/UpdatePassword";
import ForgotPassword from "./Components/ForgotPassword";
import PaymentQRCode from "./Components/Qr";
import Refund from "./Components/Refund";
import Footer from "./Components/Footer";
import TrainTicket from "./Components/Trains/TicketComponent";
import AvailableTrainsPage from "./Components/AvailableTrainsPage";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [role, setRole] = useState('');

    useEffect(() => {
        // Check if user is already logged in
        const storedRole = localStorage.getItem('role');
        if (storedRole) {
            setRole(storedRole);
            setIsLoggedIn(true);
        }
    }, []);

    // Function to handle successful login and set role
    const handleLogin = (role) => {
        setRole(role);
        setIsLoggedIn(true);
    };

    return (
        <Router>
            
            <div className="app-container">
                {/* Conditional rendering of header based on user's role */}
                {isLoggedIn && role === 'Admin' ? (
                    <HeaderAdmin isLoggedIn={isLoggedIn} setLoggedIn={setIsLoggedIn} />
                ) : (
                    <Header isLoggedIn={isLoggedIn} setLoggedIn={setIsLoggedIn} />
                )}

                <Routes>
                    <Route path="/tick" element={<TrainTicket />}/>
                    <Route path="/refund" element={<Refund />}/>
                    <Route path="/footer" element={<Footer />}/>
                    <Route path="/availabletrains" element={<AvailableTrainsPage />} />


                    
                    <Route path="/qr" element={<PaymentQRCode />}/>
                    <Route path="/pnrticket" element={<PnrTicket />}/>
                    <Route path="/" element={<Home />} />
                    <Route path="/home" element={<Home />} />
                    <Route path="/forgotpassword" element={<ForgotPassword />} />
                    {/* Pass handleLogin function to Login component */}
                    <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} handleLogin={handleLogin} />} />
                    <Route path="/adduser" element={<AddUser />} />
                    <Route path="/addbooking" element={isLoggedIn ? <AddBooking /> : <Login setIsLoggedIn={setIsLoggedIn} handleLogin={handleLogin} />}/>
                    <Route path="/profile" element={isLoggedIn ? <UserProfile /> : <Login setIsLoggedIn={setIsLoggedIn} handleLogin={handleLogin} />}/>
                    <Route path="/payment" element={isLoggedIn ? <PaymentSuccess /> : <Login setIsLoggedIn={setIsLoggedIn} handleLogin={handleLogin} />}/>
                    <Route path="/logout" element={<Logout setIsLoggedIn={setIsLoggedIn} setRole={setRole} />}/>
                    <Route path="/deleteuser" element={<DeleteUser setLoggedIn={setIsLoggedIn} />}/>
                    <Route path="/getuserdetails"  element={isLoggedIn ? <GetUserDetails /> : <Login setIsLoggedIn={setIsLoggedIn} handleLogin={handleLogin} />}/>
                    <Route path="/getbookings" element={isLoggedIn ? <GetBookings /> : <Login setIsLoggedIn={setIsLoggedIn} handleLogin={handleLogin} />}/>
                    <Route path="/payment" element={<UpiPayment />}/>
                    <Route path="/tickets" element={isLoggedIn ? <Tickets /> : <Login setIsLoggedIn={setIsLoggedIn} handleLogin={handleLogin} />}/>
                    <Route path="/updatepassword" element={isLoggedIn ? <UpdatePassword /> : <Login setIsLoggedIn={setIsLoggedIn} handleLogin={handleLogin} />}/>

                    {/* Routes for admin operations */}
                    {isLoggedIn && role === 'Admin' && (
                        <>
                            <Route path="/addtrain" element={<AddTrain />} />
                            <Route path="/addtier" element={<AddTier />} />
                            <Route path="/deletetrain" element={<DeleteTrain />} />
                            <Route path="/getalltrains" element={<GetAllTrains />} />
                            <Route path="/getallusers" element={<GetAllUsers />} />
                            <Route path="/trainstiers/:trainId" element={<TrainTiers />} />
                            {/* Add more admin routes as needed */}
                            <Route path="/adminhomepage" element={<AdminHomePage />} />
                            <Route path="/bookingsbyuser" element={<BookingsByUser />} />
                            <Route path="/passengerslist" element={<PassengerList />} />
                            <Route path="/trainpassengerlist" element={<PassengerListTrain />} />
                            
                        </>
                    )}
                </Routes>
            </div>
        </Router>
    );
}

export default App;
