import React from "react";

const Footer = () => {

  return (
    <footer
      className="footer"
      id="contact"
    >

      <div className="container">

        <div className="footer-grid">

          {/* BRAND */}

          <div className="footer-brand">

            <a
              href="#home"
              className="logo footer-logo"
            >

              <span className="logo-icon">
                <i className="bi bi-egg-fried"></i>
              </span>

              Dine<span>Ease</span>

            </a>


            <p>
              Making restaurant reservations simple,
              convenient and enjoyable for everyone.
            </p>


            <div className="social-icons">

              <a href="#facebook">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#instagram">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#twitter">
                <i className="bi bi-twitter-x"></i>
              </a>

              <a href="#youtube">
                <i className="bi bi-youtube"></i>
              </a>

            </div>

          </div>


          {/* QUICK LINKS */}

          <div className="footer-column">

            <h3>
              Quick Links
            </h3>

            <a href="#home">
              Home
            </a>

            <a href="#restaurants">
              Restaurants
            </a>

            <a href="#about">
              About Us
            </a>

            <a href="#contact">
              Contact
            </a>

          </div>


          {/* SERVICES */}

          <div className="footer-column">

            <h3>
              Services
            </h3>

            <a href="#restaurants">
              Table Reservation
            </a>

            <a href="#restaurants">
              Restaurant Discovery
            </a>

            <a href="#restaurants">
              Event Dining
            </a>

            <a href="#restaurants">
              Private Dining
            </a>

          </div>


          {/* CONTACT */}

          <div className="footer-column contact-column">

            <h3>
              Contact Us
            </h3>

            <p>
              <i className="bi bi-geo-alt"></i>
              Kolkata, West Bengal, India
            </p>

            <p>
              <i className="bi bi-telephone"></i>
              +91 98765 43210
            </p>

            <p>
              <i className="bi bi-envelope"></i>
              hello@dineease.com
            </p>

            <p>
              <i className="bi bi-clock"></i>
              Mon - Sun: 10 AM - 10 PM
            </p>

          </div>

        </div>


        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} DineEase.
            All Rights Reserved.
          </p>

          <div>

            <a href="#privacy">
              Privacy Policy
            </a>

            <a href="#terms">
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;