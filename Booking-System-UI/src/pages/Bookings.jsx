
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import '../styles/Bookings.css'; // We'll create this

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock data for now, replace with api.get('/bookings') later
        const fetchBookings = async () => {
            try {
                // const response = await api.get('/bookings');
                // setBookings(response.data.bookings);

                // Simulating delay
                setTimeout(() => {
                    setBookings([
                        { id: 1, date: '2023-10-25', time: '19:00', guests: 2, table: 'Table 5', status: 'Confirmed' },
                        { id: 2, date: '2023-10-28', time: '20:30', guests: 4, table: 'Table 2', status: 'Pending' },
                        { id: 3, date: '2023-11-02', time: '18:00', guests: 6, table: 'Table 8', status: 'Cancelled' },
                    ]);
                    setLoading(false);
                }, 1000);
            } catch (error) {
                console.error('Error fetching bookings:', error);
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

    return (
        <div className="bookings-container container">
            <div className="bookings-header">
                <h1>Your Bookings</h1>
                <Link to="/bookings/new" className="btn btn-primary">New Booking</Link>
            </div>

            <div className="bookings-list">
                {bookings.length === 0 ? (
                    <div className="no-bookings glass-panel">
                        <p>You haven't made any bookings yet.</p>
                        <Link to="/bookings/new" className="btn btn-secondary">Book a Table</Link>
                    </div>
                ) : (
                    bookings.map((booking) => (
                        <div key={booking.id} className="booking-card glass-panel">
                            <div className="booking-info">
                                <div className="booking-date">
                                    <span className="date-day">{new Date(booking.date).getDate()}</span>
                                    <span className="date-month">{new Date(booking.date).toLocaleString('default', { month: 'short' })}</span>
                                </div>
                                <div className="booking-details">
                                    <h3>Dinner Reservation</h3>
                                    <p className="detail-row">
                                        <span>🕒 {booking.time}</span>
                                        <span>👥 {booking.guests} Guests</span>
                                        <span>🪑 {booking.table}</span>
                                    </p>
                                </div>
                            </div>
                            <div className="booking-status">
                                <span className={`status-badge status-${booking.status.toLowerCase()}`}>
                                    {booking.status}
                                </span>
                                <button className="btn btn-sm btn-secondary">Details</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Bookings;
