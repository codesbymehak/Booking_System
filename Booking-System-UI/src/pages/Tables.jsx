
import React, { useState, useEffect } from 'react';
import '../styles/Tables.css'; // We'll create this

const Tables = () => {
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock data
        setTimeout(() => {
            setTables([
                { id: 1, number: 1, capacity: 2, status: 'available', location: 'Window' },
                { id: 2, number: 2, capacity: 4, status: 'occupied', location: 'Center' },
                { id: 3, number: 3, capacity: 4, status: 'reserved', location: 'Center' },
                { id: 4, number: 4, capacity: 6, status: 'available', location: 'Booth' },
                { id: 5, number: 5, capacity: 2, status: 'available', location: 'Patio' },
                { id: 6, number: 6, capacity: 8, status: 'occupied', location: 'Private' },
            ]);
            setLoading(false);
        }, 800);
    }, []);

    const addTable = () => {
        const newId = tables.length + 1;
        setTables([...tables, {
            id: newId,
            number: newId,
            capacity: 4,
            status: 'available',
            location: 'Main'
        }]);
    };

    if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

    return (
        <div className="tables-container container">
            <div className="tables-header">
                <h1>Table Management</h1>
                <button className="btn btn-primary" onClick={addTable}>Add Table</button>
            </div>

            <div className="tables-grid">
                {tables.map(table => (
                    <div key={table.id} className={`table-card glass-panel status-${table.status}`}>
                        <div className="table-top">
                            <span className="table-number">T{table.number}</span>
                            <span className={`status-dot dot-${table.status}`}></span>
                        </div>
                        <div className="table-info">
                            <p>👥 {table.capacity} Seats</p>
                            <p>📍 {table.location}</p>
                        </div>
                        <div className="table-status-label">
                            {table.status.charAt(0).toUpperCase() + table.status.slice(1)}
                        </div>
                        <div className="table-actions">
                            <button className="btn btn-sm btn-secondary">Edit</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Tables;
