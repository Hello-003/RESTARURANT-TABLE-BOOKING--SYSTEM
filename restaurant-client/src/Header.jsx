import React from "react";

const Header = ({ onBookClick }) => {

  return (
    <header className="header">

      <div className="container header-container">

        {/* LOGO */}

        <a
          href="#home"
          className="logo"
        >

          <span className="logo-icon">
            <i className="bi bi-egg-fried"></i>
          </span>

          Dine<span>Ease</span>

        </a>


        {/* NAVIGATION */}

        <nav className="navigation">

          <a
            href="#home"
            className="active"
          >
            Home
          </a>

          <a href="#restaurants">
            Restaurants
          </a>

          <a href="#about">
            About
          </a>

          <a href="#contact">
            Contact
          </a>

        </nav>


        {/* HEADER BUTTON */}

        <button
          className="header-button"
          onClick={onBookClick}
        >

          <i className="bi bi-calendar-check"></i>

          Book a Table

        </button>

      </div>

    </header>
  );
};

export default Header;