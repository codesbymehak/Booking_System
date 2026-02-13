
import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Welcome Back, <span className="highlight">{user?.name}</span></h1>
                <p>Here's what's happening today at your restaurant.</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card glass-panel">
                    <div className="stat-icon">📅</div>
                    <div className="stat-content">
                        <h3>Today's Bookings</h3>
                        <p className="stat-value">12</p>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-icon">👥</div>
                    <div className="stat-content">
                        <h3>Active Guests</h3>
                        <p className="stat-value">45</p>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-icon">✅</div>
                    <div className="stat-content">
                        <h3>Available Tables</h3>
                        <p className="stat-value">8</p>
                    </div>
                </div>
                <div className="stat-card glass-panel">
                    <div className="stat-icon">⭐</div>
                    <div className="stat-content">
                        <h3>Total Reviews</h3>
                        <p className="stat-value">128</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-sections">
                <div className="recent-activity glass-panel">
                    <h2>Recent Activity</h2>
                    <ul className="activity-list">
                        <li className="activity-item">
                            <span className="activity-time">10:30 AM</span>
                            <span className="activity-desc">New booking from <strong>Sarah Jen</strong> for 4 people.</span>
                        </li>
                        <li className="activity-item">
                            <span className="activity-time">09:15 AM</span>
                            <span className="activity-desc">Table 5 marked as <strong>Occupied</strong>.</span>
                        </li>
                        <li className="activity-item">
                            <span className="activity-time">Yesterday</span>
                            <span className="activity-desc">Menu item <strong>Grilled Salmon</strong> updated.</span>
                        </li>
                    </ul>
                </div>

                <div className="quick-actions glass-panel">
                    <h2>Quick Actions</h2>
                    <div className="actions-grid">
                        <button className="btn btn-secondary">New Booking</button>
                        <button className="btn btn-secondary">Add Menu Item</button>
                        <button className="btn btn-secondary">Manage Tables</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
