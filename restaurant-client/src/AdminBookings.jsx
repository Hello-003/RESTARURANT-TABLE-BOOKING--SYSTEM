import React, { useEffect, useState } from 'react';

function AdminBookings() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch('http://localhost/restaurant-api/get_bookings.php')
      .then(res => res.json())
      .then(data => setList(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h3>All Reservations</h3>
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Date</th>
            <th>Time</th>
            <th>Guests</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.phone}</td>
              <td>{item.booking_date}</td>
              <td>{item.booking_time}</td>
              <td>{item.guests}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminBookings;