import React, { useState, useEffect } from 'react';
const API_BASE_URL = 'http://localhost/restaurant_api';
export default function HomePage() {
  const [menuItems, setMenuItems] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(true);
  // Booking Form State
  const [booking, setBooking] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    booking_date: '',
    booking_time: '',
    guest_count: 2,
    special_request: ''
  });
  const [bookingStatus, setBookingStatus] = useState(null);
  // Fetch Menu from PHP API
  useEffect(() => {
    fetch(`${API_BASE_URL}/get_menu.php`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setMenuItems(data.data);
        }
        setLoadingMenu(false);
      })
      .catch((err) => {
        console.error('Error loading menu:', err);
        setLoadingMenu(false);
      });
  }, []);
  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value
    });
  };
  // Submit Booking to PHP API
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingStatus({
      type: 'info',
      message: 'Submitting booking...'
    });
    fetch(`${API_BASE_URL}/book_table.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(booking)
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setBookingStatus({
            type: 'success',
            message: `${data.message} Booking Ref #${data.booking_id}`
          });
          setBooking({
            customer_name: '',
            customer_email: '',
            customer_phone: '',
            booking_date: '',
            booking_time: '',
            guest_count: 2,
            special_request: ''
          });
        } else {
          setBookingStatus({
            type: 'error',
            message: data.message
          });
        }
      })
      .catch(() => {
        setBookingStatus({
          type: 'error',
          message: 'Failed to connect to server.'
        });
      });
  };
  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        padding: '20px',
        maxWidth: '1000px',
        margin: '0 auto'
      }}
    >
      {/* 1. Header & Restaurant Info */}
      <header
        style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}
      >
        <h1>La Bella Bistro</h1>
        <p>Authentic Italian Dining & Fine Wine</p>
        <div
          style={{
            background: '#f5f5f5',
            padding: '15px',
            borderRadius: '8px'
          }}
        >
          <p>
            <strong>Opening Hours:</strong> Mon-Sun: 11:00 AM - 10:00 PM
          </p>
          <p>
            <strong>Address:</strong> 123 Gourmet Street, Foodville
          </p>
          <p>
            <strong>Phone:</strong> +1 (555) 019-2834
          </p>
        </div>
      </header>
      {/* 2. Menu Section */}
      <section style={{ marginBottom: '40px' }}>
        <h2>Our Menu Highlights</h2>
        {loadingMenu ? (
          <p>Loading menu...</p>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px'
            }}
          >
            {menuItems.map((item) => (
              <div
                key={item.id}
                style={{
                  border: '1px solid #ddd',
                  padding: '15px',
                  borderRadius: '8px'
                }}
              >
                <span
                  style={{
                    fontSize: '12px',
                    color: '#888',
                    textTransform: 'uppercase'
                  }}
                >
                  {item.category}
                </span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <strong>
                  ${parseFloat(item.price).toFixed(2)}
                </strong>
              </div>
            ))}
          </div>
        )}
      </section>
      {/* 3. Table Booking Section */}
      <section
        style={{
          background: '#f9f9f9',
          padding: '25px',
          borderRadius: '8px'
        }}
      >
        <h2>Book a Table</h2>
        {bookingStatus && (
          <div
            style={{
              padding: '10px',
              marginBottom: '15px',
              background:
                bookingStatus.type === 'success'
                  ? '#d4edda'
                  : '#f8d7da'
            }}
          >
            {bookingStatus.message}
          </div>
        )}
        <form
          onSubmit={handleBookingSubmit}
          style={{
            display: 'grid',
            gap: '15px'
          }}
        >
          <input
            type="text"
            name="customer_name"
            placeholder="Full Name"
            value={booking.customer_name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="customer_email"
            placeholder="Email Address"
            value={booking.customer_email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="customer_phone"
            placeholder="Phone Number"
            value={booking.customer_phone}
            onChange={handleChange}
            required
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="date"
              name="booking_date"
              value={booking.booking_date}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            />
            <input
              type="time"
              name="booking_time"
              value={booking.booking_time}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            />
            <input
              type="number"
              name="guest_count"
              min="1"
              max="20"
              value={booking.guest_count}
              onChange={handleChange}
              required
              style={{ flex: 1 }}
            />
          </div>
          <textarea
            name="special_request"
            placeholder="Special Requests (optional)"
            value={booking.special_request}
            onChange={handleChange}
          />
          <button
            type="submit"
            style={{
              padding: '12px',
              background: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Confirm Reservation
          </button>
        </form>
      </section>
    </div>
  );
}