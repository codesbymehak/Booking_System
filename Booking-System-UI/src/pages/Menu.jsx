
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import '../styles/Menu.css';

const Menu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('all');

    useEffect(() => {
        // Mock data
        setTimeout(() => {
            setMenuItems([
                { id: 1, name: 'Truffle Pasta', price: 24, category: 'mains', desc: 'Hand-made pasta with black truffle sauce', image: '🍝' },
                { id: 2, name: 'Wagyu Burger', price: 18, category: 'mains', desc: 'Premium wagyu beef with aged cheddar', image: '🍔' },
                { id: 3, name: 'Caesar Salad', price: 12, category: 'starters', desc: 'Classic caesar with parmesan shavings', image: '🥗' },
                { id: 4, name: 'Chocolate Lava Cake', price: 10, category: 'desserts', desc: 'Molten chocolate center with vanilla ice cream', image: '🍰' },
                { id: 5, name: 'Lobster Bisque', price: 16, category: 'starters', desc: 'Creamy soup with fresh lobster chunks', image: '🥣' },
                { id: 6, name: 'Signature Cocktail', price: 14, category: 'drinks', desc: 'Gin based cocktail with elderflower', image: '🍸' },
            ]);
            setLoading(false);
        }, 800);
    }, []);

    const filteredItems = category === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === category);

    const categories = ['all', 'starters', 'mains', 'desserts', 'drinks'];

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

    return (
        <div className="menu-container container">
            <div className="menu-header">
                <h1>Our Menu</h1>
                <Link to="/menu/new" className="btn btn-primary">Add Item</Link>
            </div>

            <div className="category-filter">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`filter-btn ${category === cat ? 'active' : ''}`}
                        onClick={() => setCategory(cat)}
                    >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                ))}
            </div>

            <div className="menu-grid">
                {filteredItems.map(item => (
                    <div key={item.id} className="menu-card glass-panel">
                        <div className="menu-image">{item.image}</div>
                        <div className="menu-content">
                            <div className="menu-title-row">
                                <h3>{item.name}</h3>
                                <span className="menu-price">${item.price}</span>
                            </div>
                            <p className="menu-desc">{item.desc}</p>
                            <div className="menu-actions">
                                <button className="btn btn-sm btn-secondary">Edit</button>
                                <button className="btn btn-sm btn-secondary delete-btn">Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Menu;
