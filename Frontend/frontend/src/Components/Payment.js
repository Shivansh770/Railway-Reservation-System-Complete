import React, { useState } from 'react';
import axios from 'axios';

const PaymentGateway = ({ bookingId, totalAmount }) => {
    const [paymentStatus, setPaymentStatus] = useState(null);

    const handlePayment = async () => {
        try {
            // Simulating payment process with a mock API call
            const response = await axios.post('http://localhost:5033/api/Payment/ProcessPayment', {
                bookingId: bookingId,
                amount: totalAmount
            });

            if (response.status === 200) {
                setPaymentStatus('success');
            } else {
                setPaymentStatus('failure');
            }
        } catch (error) {
            console.error('Error processing payment:', error);
            setPaymentStatus('failure');
        }
    };

    return (
        <div className="payment-container">
            {paymentStatus === 'success' && (
                <div className="payment-success">
                    <h3>Payment Successful!</h3>
                    <p>Thank you for your payment.</p>
                </div>
            )}
            {paymentStatus === 'failure' && (
                <div className="payment-failure">
                    <h3>Payment Failed</h3>
                    <p>There was an issue processing your payment. Please try again later.</p>
                </div>
            )}
            {!paymentStatus && (
                <div className="payment-button">
                    <button onClick={handlePayment}>Pay Now</button>
                </div>
            )}
        </div>
    );
};

export default PaymentGateway;
