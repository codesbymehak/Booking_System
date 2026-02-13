
import React from 'react';
import '../styles/Home.css'; // We'll create this

const Home = () => {
    return (
        <div className="home-container">
            <div className="hero-section glass-panel">
                <h1 className="hero-title">Experience <span className="highlight">Modern Dining</span></h1>
                <p className="hero-subtitle">
                    Seamlessly book your table, explore our curated menu, and manage your dining experience.
                </p>
                <div className="hero-actions">
                    <button className="btn btn-primary btn-lg">Book a Table</button>
                    <button className="btn btn-secondary btn-lg">View Menu</button>
                </div>
            </div>

            <div className="features-grid">
                <div className="feature-card glass-panel">
                    <div className="feature-icon">📅</div>
                    <h3>Easy Booking</h3>
                    <p>Reserve your spot in seconds with our intuitive booking system.</p>
                </div>
                <div className="feature-card glass-panel">
                    <div className="feature-icon">🍽️</div>
                    <h3>Curated Menu</h3>
                    <p>Explore our seasonal dishes and chef's specials before you arrive.</p>
                </div>
                <div className="feature-card glass-panel">
                    <div className="feature-icon">✨</div>
                    <h3>Premium Service</h3>
                    <p>Manage your preferences and special requests with ease.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
