import React, { useState, useEffect } from 'react';

function App() {
  const [view, setView] = useState('home'); 
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    booking_date: '',
    booking_time: '',
    guests: 1
  });
  const [message, setMessage] = useState('');
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await fetch('http://localhost/restaurant-api/get_bookings.php');
      const data = await res.json();
      setBookings(data);
    } catch (err) {
      console.error("Data load error:", err);
    }
  };

  useEffect(() => {
    if (view === 'admin') {
      fetchBookings();
    }
  }, [view]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Processing your booking...');

    try {
      const response = await fetch('http://localhost/restaurant-api/book.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      if (result.status === 'success') {
        setMessage('✅ ' + result.message);
        setFormData({ name: '', email: '', phone: '', booking_date: '', booking_time: '', guests: 1 });
      } else {
        setMessage('❌ ' + result.message);
      }
    } catch (error) {
      setMessage('❌ Failed to connect to server');
    }
  };

  const menuItems = [
    { id: 1, name: "Margherita Pizza", price: "$14.99", img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&q=80" },
    { id: 2, name: "Truffle Pasta", price: "$18.50", img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&q=80" },
    { id: 3, name: "Grilled Salmon", price: "$22.00", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80" }
  ];

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#333', margin: 0, padding: 0 }}>
      {/* Navigation Header */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 40px', background: '#111827', color: '#fff' }}>
        <h2 style={{ margin: 0, color: '#f59e0b', cursor: 'pointer' }} onClick={() => setView('home')}>La Bella Bistro</h2>
        <div>
          <button onClick={() => setView('home')} style={navBtnStyle(view === 'home')}>Home</button>
          <button onClick={() => setView('admin')} style={navBtnStyle(view === 'admin')}>Admin Dashboard</button>
        </div>
      </nav>

      {view === 'home' ? (
        <>
          {/* Hero Banner with Image */}
          <div style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: '#fff',
            textAlign: 'center',
            padding: '80px 20px'
          }}>
            <h1 style={{ fontSize: '42px', margin: '0 0 10px 0' }}>Authentic Italian Dining & Fine Wine</h1>
            <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>Opening Hours: Mon-Sun: 11:00 AM - 10:00 PM | Phone: +1 (555) 019-2834</p>
          </div>

          {/* Menu Highlights with Images */}
          <section style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Our Menu Highlights</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
              {menuItems.map(item => (
                <div key={item.id} style={{ border: '1px solid #e5e7eb', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                  <img src={item.img} alt={item.name} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                  <div style={{ padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0, fontSize: '18px' }}>{item.name}</h3>
                    <span style={{ fontWeight: 'bold', color: '#e11d48' }}>{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Booking Form & Map Side by Side */}
          <section style={{ background: '#f9fafb', padding: '40px 20px' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
              
              {/* Table Booking Form */}
              <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.08)' }}>
                <h3 style={{ marginTop: 0 }}>Book a Table</h3>
                {message && <div style={{ padding: '10px', marginBottom: '15px', background: '#f3f4f6', borderRadius: '4px', fontSize: '14px' }}>{message}</div>}
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required style={inputStyle} />
                  <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required style={inputStyle} />
                  <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required style={inputStyle} />
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input type="date" name="booking_date" value={formData.booking_date} onChange={handleChange} required style={{ ...inputStyle, flex: 1 }} />
                    <input type="time" name="booking_time" value={formData.booking_time} onChange={handleChange} required style={{ ...inputStyle, flex: 1 }} />
                  </div>
                  <input type="number" name="guests" min="1" max="20" placeholder="Number of Guests" value={formData.guests} onChange={handleChange} required style={inputStyle} />
                  <button type="submit" style={{ padding: '12px', background: '#dc2626', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Confirm Reservation
                  </button>
                </form>
              </div>

              {/* Location Map */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <h3 style={{ margin: 0 }}>Our Location</h3>
                <p style={{ margin: 0, color: '#6b7280' }}>123 Gourmet Street, Foodville</p>
                <div style={{ width: '100%', height: '280px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #d1d5db' }}>
                  <iframe 
                    title="Location"
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    src="https://maps.google.com/maps?q=Kolkata&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  ></iframe>
                </div>
              </div>

            </div>
          </section>
        </>
      ) : (
        /* Admin Dashboard */
        <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>Admin Booking Dashboard</h2>
            <button onClick={fetchBookings} style={{ padding: '8px 16px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Refresh Data
            </button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.06)' }}>
            <thead>
              <tr style={{ background: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}>
                <th style={thStyle}>ID</th>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Phone</th>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Time</th>
                <th style={thStyle}>Guests</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length > 0 ? (
                bookings.map((b) => (
                  <tr key={b.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={tdStyle}>{b.id}</td>
                    <td style={tdStyle}>{b.name}</td>
                    <td style={tdStyle}>{b.email}</td>
                    <td style={tdStyle}>{b.phone}</td>
                    <td style={tdStyle}>{b.booking_date}</td>
                    <td style={tdStyle}>{b.booking_time}</td>
                    <td style={tdStyle}>{b.guests}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '20px', color: '#6b7280' }}>No reservations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '20px', background: '#111827', color: '#9ca3af', fontSize: '14px', marginTop: '40px' }}>
        © 2026 La Bella Bistro. All rights reserved.
      </footer>
    </div>
  );
}

const inputStyle = {
  padding: '10px',
  borderRadius: '4px',
  border: '1px solid #d1d5db',
  outline: 'none',
  fontSize: '14px'
};

const navBtnStyle = (active) => ({
  background: active ? '#f59e0b' : 'transparent',
  color: active ? '#000' : '#fff',
  border: 'none',
  padding: '8px 16px',
  marginLeft: '10px',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: 'bold'
});

const thStyle = { padding: '12px', fontSize: '14px', color: '#374151' };
const tdStyle = { padding: '12px', fontSize: '14px', color: '#4b5563' };

export default App;