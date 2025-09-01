import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-white">
      <div className="container py-4">
        <div className="row">
          <div className="col-md-4">
            <h5 className="mb-4">About Us</h5>
            <p className="text-muted">"Life is a journey that must be traveled no matter how bad the roads and accommodations."</p>
          </div>
          <div className="col-md-4">
            <h5 className="mb-4">Contact Us</h5>
            <ul className="list-unstyled text-muted">
              <li>123 Railway St, Cityville, Country</li>
              <li>Email: info@railReserve.com</li>
              <li>Phone: +123 456 7890</li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5 className="mb-4">Follow Us</h5>
            <ul className="list-inline social-icons mb-0">
              <li className="list-inline-item"><a href="#"><i className="fab fa-facebook-f"></i></a></li>
              <li className="list-inline-item"><a href="#"><i className="fab fa-twitter"></i></a></li>
              <li className="list-inline-item"><a href="#"><i className="fab fa-linkedin-in"></i></a></li>
              <li className="list-inline-item"><a href="#"><i className="fab fa-instagram"></i></a></li>
            </ul>
          </div>
        </div>
        <hr />
        <div className="row">
          <div className="col-md-6">
            <p className="mb-0 text-muted">&copy; RailReserve. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-md-right">
            <ul className="list-inline">
              <li className="list-inline-item"><a href="#">Terms of Use</a></li>
              <li className="list-inline-item"><a href="#">Privacy Policy</a></li>
              <li className="list-inline-item"><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
