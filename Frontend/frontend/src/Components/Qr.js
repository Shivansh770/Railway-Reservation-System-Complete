import React, { useState } from 'react';
import './Qr.css';
import { Link, useNavigate } from 'react-router-dom';
import QRCode from 'qrcode.react';

const PaymentQRCode = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  });
  const [upiId, setUpiId] = useState('');
  const [bankDetails, setBankDetails] = useState({
    bankName: '',
    accountNumber: '',
    ifscCode: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const [totalFare, setTotalFare] = useState(150); // Example: Replace with actual total fare state

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    setErrors({});
  };

  const handleCardDetailsChange = (e) => {
    const { name, value } = e.target;
    setCardDetails({
      ...cardDetails,
      [name]: value
    });
    validateCardField(name, value);
  };

  const handleUpiChange = (e) => {
    const value = e.target.value;
    setUpiId(value);
    validateUpiId(value);
  };

  const handleBankDetailsChange = (e) => {
    const { name, value } = e.target;
    setBankDetails({
      ...bankDetails,
      [name]: value
    });
    validateBankField(name, value);
  };

  const validateCardField = (name, value) => {
    let error = '';
    switch (name) {
      case 'cardNumber':
        error = value.replace(/\s/g, '').match(/^[0-9]{16}$/) ? '' : 'Invalid card number';
        break;
      case 'cardHolder':
        error = value.match(/^[a-zA-Z\s]+$/) ? '' : 'Invalid card holder name';
        break;
      case 'expiryDate':
        error = value.match(/^(0[1-9]|1[0-2])\/([0-9]{2})$/) ? '' : 'Invalid expiry date (MM/YY)';
        break;
      case 'cvv':
        error = value.match(/^[0-9]{3,4}$/) ? '' : 'Invalid CVV';
        break;
      default:
        break;
    }
    setErrors(prevErrors => ({ ...prevErrors, [name]: error }));
  };

  const validateUpiId = (value) => {
    const error = value.match(/^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}$/) ? '' : 'Invalid UPI ID';
    setErrors(prevErrors => ({ ...prevErrors, upiId: error }));
  };

  const validateBankField = (name, value) => {
    let error = '';
    switch (name) {
      case 'bankName':
        error = value ? '' : 'Please select a bank';
        break;
      case 'accountNumber':
        error = value.match(/^[0-9]{9,18}$/) ? '' : 'Invalid account number';
        break;
      case 'ifscCode':
        error = value.match(/^[A-Z]{4}0[A-Z0-9]{6}$/) ? '' : 'Invalid IFSC code';
        break;
      default:
        break;
    }
    setErrors(prevErrors => ({ ...prevErrors, [name]: error }));
  };

  const validateForm = () => {
    let isValid = true;
    let newErrors = {};

    if (paymentMethod === 'card') {
      Object.keys(cardDetails).forEach(key => {
        if (!cardDetails[key]) {
          newErrors[key] = 'This field is required';
          isValid = false;
        } else {
          validateCardField(key, cardDetails[key]);
          if (errors[key]) isValid = false;
          newErrors[key] = errors[key];
        }
      });
    } else if (paymentMethod === 'upi') {
      if (!upiId) {
        newErrors.upiId = 'This field is required';
        isValid = false;
      } else {
        validateUpiId(upiId);
        if (errors.upiId) isValid = false;
        newErrors.upiId = errors.upiId;
      }
    } else if (paymentMethod === 'netbanking') {
      Object.keys(bankDetails).forEach(key => {
        if (!bankDetails[key]) {
          newErrors[key] = 'This field is required';
          isValid = false;
        } else {
          validateBankField(key, bankDetails[key]);
          if (errors[key]) isValid = false;
          newErrors[key] = errors[key];
        }
      });
    }

    setErrors(newErrors);
    return isValid;
  };

  const simulatePaymentAPI = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const isSuccess = Math.random() < 0.8;
        if (isSuccess) {
          resolve({ status: 'success', message: 'Payment successful!' });
        } else {
          reject({ status: 'error', message: 'Payment failed. Please try again.' });
        }
      }, 2000);
    });
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      setErrors({ paymentMethod: 'Please select a payment method' });
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setPaymentStatus(null);

    try {
      const result = await simulatePaymentAPI();
      setPaymentStatus(result);

      // Navigate to payment page if payment is successful
      if (result.status === 'success') {
        navigate('/payment'); // Navigate only on success
      }
    } catch (error) {
      setPaymentStatus(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="payment-container">
      <h2>Secure Payment</h2>
      <div className="payment-methods">
        <button 
          className={`method-btn ${paymentMethod === 'card' ? 'active' : ''}`} 
          onClick={() => handlePaymentMethodChange('card')}
        >
          <i className="fas fa-credit-card"></i> Card
        </button>
        <button 
          className={`method-btn ${paymentMethod === 'upi' ? 'active' : ''}`} 
          onClick={() => handlePaymentMethodChange('upi')}
        >
          <i className="fas fa-mobile-alt"></i> UPI
        </button>
        <button 
          className={`method-btn ${paymentMethod === 'netbanking' ? 'active' : ''}`} 
          onClick={() => handlePaymentMethodChange('netbanking')}
        >
          <i className="fas fa-university"></i> Net Banking
        </button>
      </div>
      {errors.paymentMethod && <span className="error-message">{errors.paymentMethod}</span>}

      {paymentMethod === 'card' && (
        <div className="card-form">
          <div className="form-group-pay">
            <label>Card Number <span className="required">*</span></label>
            <input 
              type="text" 
              name="cardNumber" 
              value={cardDetails.cardNumber} 
              onChange={handleCardDetailsChange}
              className={`form-input-pay ${errors.cardNumber ? 'input-error' : ''}`}
              placeholder="1234 5678 9012 3456"
              required
            />
            {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
          </div>
          <div className="form-group-pay">
            <label>Card Holder <span className="required">*</span></label>
            <input 
              type="text" 
              name="cardHolder" 
              value={cardDetails.cardHolder} 
              onChange={handleCardDetailsChange}
              className={`form-input-pay ${errors.cardHolder ? 'input-error' : ''}`}
              placeholder="John Doe"
              required
            />
            {errors.cardHolder && <span className="error-message">{errors.cardHolder}</span>}
          </div>
          <div className="form-row">
            <div className="form-group-pay">
              <label>Expiry Date <span className="required">*</span></label>
              <input 
                type="text" 
                name="expiryDate" 
                value={cardDetails.expiryDate} 
                onChange={handleCardDetailsChange}
                className={`form-input-pay ${errors.expiryDate ? 'input-error' : ''}`}
                placeholder="MM/YY"
                required
              />
              {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
            </div>
            <div className="form-group-pay">
              <label>CVV <span className="required">*</span></label>
              <input 
                type="text" 
                name="cvv" 
                value={cardDetails.cvv} 
                onChange={handleCardDetailsChange}
                className={`form-input-pay ${errors.cvv ? 'input-error' : ''}`}
                placeholder="123"
                required
              />
              {errors.cvv && <span className="error-message">{errors.cvv}</span>}
            </div>
          </div>
        </div>
      )}

      {paymentMethod === 'upi' && (
        <div className="upi-form">
          <div className="form-group-pay">
            <label>UPI ID <span className="required">*</span></label>
            <input 
              type="text" 
              value={upiId} 
              onChange={handleUpiChange}
              className={`form-input-pay ${errors.upiId ? 'input-error' : ''}`}
              placeholder="yourname@upi"
              required
            />
            {errors.upiId && <span className="error-message">{errors.upiId}</span>}
          </div>
          <div className="qr-code1">
            <QRCode 
              value={`${localStorage.getItem('totalFare')}`}  // Ensure UPI format with `upi://`
            />
          </div>
        </div>
      )}

      {paymentMethod === 'netbanking' && (
        <div className="netbanking-form">
          <div className="form-group-pay">
            <label>Select Bank <span className="required">*</span></label>
            <select 
              name="bankName" 
              value={bankDetails.bankName} 
              onChange={handleBankDetailsChange}
              required
              className={`form-input-pay ${errors.bankName ? 'input-error' : ''}`}
            >
              <option value="">Choose your bank</option>
              <option value="SBI">State Bank of India</option>
              <option value="HDFC">HDFC Bank</option>
              <option value="ICICI">ICICI Bank</option>
              <option value="Axis">Axis Bank</option>
              <option value="PNB">Punjab National Bank</option>
            </select>
            {errors.bankName && <span className="error-message">{errors.bankName}</span>}
          </div>
          <div className="form-group-pay">
            <label>Account Number <span className="required">*</span></label>
            <input 
              type="text" 
              name="accountNumber" 
              value={bankDetails.accountNumber} 
              onChange={handleBankDetailsChange}
              required
              className={`form-input-pay ${errors.accountNumber ? 'input-error' : ''}`}
              placeholder="Enter your account number"
            />
            {errors.accountNumber && <span className="error-message">{errors.accountNumber}</span>}
          </div>
          <div className="form-group-pay">
            <label>IFSC Code <span className="required">*</span></label>
            <input 
              type="text" 
              name="ifscCode" 
              value={bankDetails.ifscCode} 
              onChange={handleBankDetailsChange}
              required
              className={`form-input-pay ${errors.ifscCode ? 'input-error' : ''}`}
              placeholder="Enter IFSC code"
            />
            {errors.ifscCode && <span className="error-message">{errors.ifscCode}</span>}
          </div>
        </div>
      )}

      <button className="pay-btn" onClick={handlePayment} disabled={isLoading}>
        {isLoading ? 'Processing...' : `Pay`}
      </button>

      {paymentStatus && (
        <div className={`payment-status ${paymentStatus.status}`}>
          {paymentStatus.message}
        </div>
      )}
    </div>
  );
};

export default PaymentQRCode;
