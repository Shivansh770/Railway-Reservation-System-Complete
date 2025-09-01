import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './AddBookings.css';

const AddBooking = () => {
    const [classOptions, setClassOptions] = useState([]);
    const [userName, setUserName] = useState('');
    const [numOfSeats, setNumOfSeats] = useState(1);
    const [selectedClass, setSelectedClass] = useState('');
    const [passengers, setPassengers] = useState([]);
    const [errorMessages, setErrorMessages] = useState([]);
    const [bookingId, setBookingId] = useState(null);
    const [classFare, setClassFare] = useState(0);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const selectedTrainNumber = localStorage.getItem('selectedTrainNumber');

    useEffect(() => {
        const fetchTrainClasses = async () => {
            if (!selectedTrainNumber) return;

            try {
                const response = await axios.get(`http://localhost:5033/api/Train/GetAvailableSeatsByTrainNumber/${selectedTrainNumber}`);

                if (response.data && response.data[selectedTrainNumber]) {
                    const classesObj = response.data[selectedTrainNumber];
                    const classes = Object.keys(classesObj).map(className => ({
                        value: className,
                        label: className,
                        availableSeats: classesObj[className]
                    }));
                    setClassOptions(classes);
                } else {
                    console.log('No available classes found for the selected train number.');
                    setClassOptions([]);
                }
            } catch (error) {
                console.error('Error fetching train classes:', error);
                setClassOptions([]);
            }
        };

        fetchTrainClasses();
    }, [selectedTrainNumber]);

    useEffect(() => {
        const fetchClassFare = async () => {
            if (!selectedClass || !selectedTrainNumber) return;

            try {
                const response = await axios.get(`http://localhost:5033/api/Train/GetPriceByTrainNumber/${selectedTrainNumber}/${selectedClass}`);
                if (response.data) {
                    setClassFare(response.data);
                } else {
                    console.log('No fare found for the selected class.');
                    setClassFare(0);
                }
            } catch (error) {
                console.error('Error fetching class fare:', error);
                setClassFare(0);
            }
        };

        fetchClassFare();
    }, [selectedClass, selectedTrainNumber]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const bookingData = {
                userName: localStorage.getItem('username'),
                trainNumber: selectedTrainNumber,
                className: selectedClass,
                numOfSeats: numOfSeats
            };

            const response = await axios.post('http://localhost:5033/api/Booking/CreateBooking', bookingData);

            if (response.status === 200) {
                // toast.success('Booking done successfully');
                console.log('Booking done successfully');
                setSuccessMessage('Redirecting to payment page. Please wait a moment...');
                setTimeout(()=> setSuccessMessage(''),6000)

                const generatedBookingId = response.data;
                localStorage.setItem('bookingId', generatedBookingId);
                setBookingId(generatedBookingId);

                const passengerData = passengers.map(passenger => ({
                    ...passenger,
                    bookingId: generatedBookingId,
                    username: localStorage.getItem('username')
                }));

                const addPassengerResponse = await axios.post(`http://localhost:5033/api/Passenger/AddPassenger/${localStorage.getItem('bookingId')}`, passengerData);

                if (addPassengerResponse.status === 200) {
                    // toast.success('Passenger(s) added successfully');
                    console.log('Passenger(s) added successfully');
                    // setSuccessMessage('Passenger(s) added successfully');
                    navigate('/qr');
                } else {
                    toast.error('Failed to add passengers');
                    console.log('Something went wrong with adding passenger(s)');
                    setErrorMessage('Failed to add passengers');
                }
            } else {
                toast.error('Failed to create booking');
                console.log('Something went wrong with the booking');
                setErrorMessage('Failed to create booking');
            }
        } catch (error) {
            console.error('Error creating booking:', error);
            toast.error('Error creating booking');
            setErrorMessage('No seats available for the selected class');
            setTimeout(() => setErrorMessage(''), 2000);
        }
    };

    const handlePassengerChange = (index, field, value) => {
        const updatedPassengers = [...passengers];
        if (!updatedPassengers[index]) {
            updatedPassengers[index] = {};
        }
        updatedPassengers[index][field] = value;
        setPassengers(updatedPassengers);
    };

    const renderPassengerInputs = () => {
        return Array.from({ length: numOfSeats }, (_, index) => (
            <div key={index} className="passenger-details-container">
                <h3>Passenger Details {index + 1}</h3>
                <div className="input-field-add-user">
                    <input
                        type="text"
                        value={passengers[index]?.passengerName || ''}
                        onChange={(e) => handlePassengerChange(index, 'passengerName', e.target.value)}
                        placeholder="Enter Passenger Name"
                        required
                    />
                    <span className="focus-border"></span>
                </div>
                <div className="input-field-add-user">
                    <input
                        type="number"
                        value={passengers[index]?.age || ''}
                        onChange={(e) => handlePassengerChange(index, 'age', parseInt(e.target.value) || '')}
                        placeholder="Enter Age"
                        required
                        min={4}
                        max={80}
                    />
                    <span className="focus-border"></span>
                </div>
                <div key={index} className="passenger-gender-field">
                    <div className="gender-radio">
                        <label>
                            <input
                                type="radio"
                                name={`gender-${index}`}
                                value="Male"
                                checked={passengers[index]?.gender === 'Male'}
                                onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                                required
                            /> Male
                        </label>
                    </div>
                    <div className="gender-radio">
                        <label>
                            <input
                                type="radio"
                                name={`gender-${index}`}
                                value="Female"
                                checked={passengers[index]?.gender === 'Female'}
                                onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                            /> Female
                        </label>
                    </div>
                </div>
            </div>
        ));
    };

    const totalFare = numOfSeats * classFare;
    localStorage.setItem('totalFare', totalFare);

    return (
        <div className='add-booking'>
            <div className="add-booking-container">
                <h2>Booking</h2>
                {errorMessage && (
                    <div className="error-message">{errorMessage}</div>
                )}
                {successMessage && (
                    <div className="success-message">{successMessage}</div>
                )}
                <form className="add-booking-form" onSubmit={handleSubmit}>
                    <div className="class-selection-container">
                        <h3>Select Travel Class</h3>
                        <div className="class-options-container">
                            {classOptions.map((option, index) => (
                                <div
                                    key={index}
                                    className={`class-option ${selectedClass === option.value ? 'selected' : ''} ${option.availableSeats === 0 ? 'disabled' : ''}`}
                                    onClick={() => {
                                        if (option.availableSeats > 0) {
                                            setSelectedClass(option.value);
                                        }
                                    }}
                                >
                                    {option.label}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="input-field-2">
                        <h3>Number of Seats Required</h3>
                        <input
                            type="number"
                            value={numOfSeats}
                            onChange={(e) => setNumOfSeats(parseInt(e.target.value))}
                            placeholder="Enter Number of Seats"
                            required
                            min={1}
                            max={4}
                        />
                    </div>
                    {renderPassengerInputs()}
                    <div className="fare-details-container">
                        <h3>Total Fare: {totalFare}</h3>
                    </div>
                    <div className="submit-button-container">
                        <button type="submit">Proceed to Payment</button>
                    </div>
                </form>
            </div>
            <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
        </div>
    );
};

export default AddBooking;












// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import './AddBookings.css';
// import UpiPayment from './Payment';
// import { Link } from 'react-router-dom';
// import { useNavigate } from 'react-router-dom';
 
// const AddBooking = () => {
//     const [classOptions, setClassOptions] = useState([]);
//     const [userName, setUserName] = useState('');
//     const [numOfSeats, setNumOfSeats] = useState(1);
//     const [selectedClass, setSelectedClass] = useState('');
//     const [passengers, setPassengers] = useState([]);
//     const [errorMessages, setErrorMessages] = useState([]);
//     const [bookingId, setBookingId] = useState(null);
//     const navigate = useNavigate();
 
//     const selectedTrainNumber = localStorage.getItem('selectedTrainNumber');
 
//     useEffect(() => {
//         const fetchTrainClasses = async () => {
//             if (!selectedTrainNumber) return;
 
//             try {
//                 const response = await axios.get(`http://localhost:5033/api/Train/GetAvailableSeatsByTrainNumber/${selectedTrainNumber}`);
 
//                 if (response.data && response.data[selectedTrainNumber]) {
//                     const classesObj = response.data[selectedTrainNumber];
//                     const classes = Object.keys(classesObj).map(className => ({
//                         value: className,
//                         label: className
//                     }));
//                     setClassOptions(classes);
//                 } else {
//                     console.log('No available classes found for the selected train number.');
//                     setClassOptions([]);
//                 }
//             } catch (error) {
//                 console.error('Error fetching train classes:', error);
//                 setClassOptions([]);
//             }
//         };
 
//         fetchTrainClasses();
//     }, [selectedTrainNumber]);
 
//     const handleSubmit = async (event) => {
//         event.preventDefault();
 
//         try {
//             const bookingData = {
//                 userName: localStorage.getItem('username'),
//                 trainNumber: selectedTrainNumber,
//                 className: selectedClass,
//                 numOfSeats: numOfSeats
//             };
 
//             const response = await axios.post('http://localhost:5033/api/Booking/CreateBooking', bookingData);
 
//             if (response.status === 200) {
//                 console.log('Booking done successfully');
//                 alert("Booking done successfully");
//                 localStorage.bookingId = response.data;
 
               
 
 
 
//                 const generatedBookingId = response.data;
//                 setBookingId(generatedBookingId);
 
//                 const passengerData = passengers.map(passenger => ({
//                     ...passenger,
//                     bookingId: generatedBookingId,
//                     username: localStorage.getItem('username')
//                 }));
 
//                 const addPassengerResponse = await axios.post(`http://localhost:5033/api/Passenger/AddPassenger/${generatedBookingId}`, passengerData);
 
//                 if (addPassengerResponse.status === 200) {
//                     console.log('Passenger(s) added successfully');
//                     alert('Passenger(s) added successfully');
//                     navigate('/payment');
//                 } else {
//                     console.log('Something went wrong with adding passenger(s)');
//                     setErrorMessages(['Failed to add passengers']);
//                 }
//             } else {
//                 console.log('Something went wrong with the booking');
//                 setErrorMessages(['Failed to create booking']);
//             }
//         } catch (error) {
//             console.error('Error creating booking:', error);
//             setErrorMessages(['No seats available for the selected class']);
//         }
//     };
 
//     const handlePassengerChange = (index, field, value) => {
//         const updatedPassengers = [...passengers];
//         if (!updatedPassengers[index]) {
//             updatedPassengers[index] = {};
//         }
//         updatedPassengers[index][field] = value;
//         setPassengers(updatedPassengers);
//     };
 
//     const renderPassengerInputs = () => {
//         return Array.from({ length: numOfSeats }, (_, index) => (
//             <div>
//                 <div key={index} className="input-fieldp">
//                     <h3>Passenger {index + 1}</h3>
//                     <input
//                         type="text"
//                         value={passengers[index]?.passengerName || ''}
//                         onChange={(e) => handlePassengerChange(index, 'passengerName', e.target.value)}
//                         placeholder="Passenger Name"
//                         required
//                     />
//                     <span className="focus-border"></span>
//                 </div>
//                 <div key={index} className="input-fieldp">
//                     <input
//                         type="number"
//                         value={passengers[index]?.age || ''}
//                         onChange={(e) => handlePassengerChange(index, 'age', parseInt(e.target.value) || '')}
//                         placeholder="Age"
//                         required
//                         min={4}
//                         max={80}
//                     />
//                     <span className="focus-border"></span>
//                 </div>
//                 <div key={index} className="input-fieldpx">
//                     <div className="gender-radio">
//                         <label>
//                             <input
//                                 type="radio"
//                                 name={`gender-${index}`}
//                                 value="Male"
//                                 checked={passengers[index]?.gender === 'Male'}
//                                 onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
//                                 required
                               
//                             /> Male
//                         </label>
//                     </div>
//                     <div className="gender-radiox">
//                         <label>
//                             <input
//                                 type="radio"
//                                 name={`gender-${index}`}
//                                 value="Female"
//                                 checked={passengers[index]?.gender === 'Female'}
//                                 onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
//                             /> Female
//                         </label>
//                     </div>
//                 </div>
//             </div>
//         ));
//     };
 
//     return (
//         <div className="add-user-container">
//             <h2>Booking</h2>
//             {errorMessages.length > 0 && (
//                 <p className="error-message">{errorMessages[0]}</p>
//             )}
//             <form onSubmit={handleSubmit}>
//                 <div className="input-fieldp">
//                     <select onChange={(e) => setSelectedClass(e.target.value)} value={selectedClass}>
//                         <option value="">Select Class</option>
//                         {classOptions.map((option, index) => (
//                             <option key={index} value={option.value}>{option.label}</option>
//                         ))}
//                     </select>
//                 </div>
//                 <div className="input-fieldp">
//                     {/* <label>Number of Seats</label> */}
//                     <input
//                         type="number"
//                         value={numOfSeats}
//                         onChange={(e) => setNumOfSeats(parseInt(e.target.value))}
//                         placeholder="Number of Seats"
//                         required
//                         min={1}
//                         max={4}
//                     />
//                     <span className="focus-border"></span>
//                 </div>
//                 {renderPassengerInputs()}
//                 <button type="submit" className="btn-79"><span>Book Seat</span></button>
//             </form>
//         </div>
//     );
// };
 
// export default AddBooking;