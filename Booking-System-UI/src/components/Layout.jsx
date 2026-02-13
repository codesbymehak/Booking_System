
import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import '../styles/Layout.css'; // We'll create this next

const Layout = () => {
    const location = useLocation();

    return (
        <div className="app-layout">
            <nav className="navbar glass-panel">
                <div className="container nav-container">
                    <Link to="/" className="nav-logo">
                        <span className="logo-icon">✨</span>
                        ServicesBooking
                    </Link>
                    <div className="nav-links">
                        <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
                        <Link to="/bookings" className={`nav-link ${location.pathname === '/bookings' ? 'active' : ''}`}>Bookings</Link>
                        <Link to="/menu" className={`nav-link ${location.pathname === '/menu' ? 'active' : ''}`}>Menu</Link>
                        <Link to="/tables" className={`nav-link ${location.pathname === '/tables' ? 'active' : ''}`}>Tables</Link>
                    </div>
                    <div className="nav-auth">
                        <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
                        <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
                    </div>
                </div>
            </nav>

            <main className="main-content container">
                <Outlet />
            </main>

            <footer className="footer">
                <div className="container">
                    <p>&copy; 2026 ServicesBooking. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
