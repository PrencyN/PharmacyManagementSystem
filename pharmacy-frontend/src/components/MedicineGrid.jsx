import React, { useState, useEffect } from 'react';
import { medicineService } from '../services/api';
import './MedicineGrid.css';

const MedicineGrid = ({ refreshTrigger, searchTerm }) => {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchMedicines();
    }, [refreshTrigger, searchTerm]);

    const fetchMedicines = async () => {
        try {
            setLoading(true);
            let response;
            
            if (searchTerm) {
                response = await medicineService.search(searchTerm);
            } else {
                response = await medicineService.getAll();
            }
            
            setMedicines(response.data);
            setError(null);
        } catch (err) {
            // Detailed error message
            let errorMessage = 'Failed to fetch medicines. ';
            
            if (err.code === 'ERR_NETWORK') {
                errorMessage += 'Cannot connect to API. Make sure backend is running on port 5000.';
                console.error('Network Error Details:', {
                    message: err.message,
                    config: err.config,
                    port: API_BASE_URL
                });
            } else if (err.response) {
                errorMessage += `Server responded with status: ${err.response.status}`;
            } else {
                errorMessage += err.message;
            }
            
            setError(errorMessage);
            console.error('Full error:', err);
        } finally {
            setLoading(false);
        }
    };

    const getRowBackgroundColor = (medicine) => {
        const today = new Date();
        const expiryDate = new Date(medicine.expiryDate);
        const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));
        
        if (daysUntilExpiry < 30) {
            return 'expiry-warning';
        }
        if (medicine.quantity < 10) {
            return 'stock-warning';
        }
        return '';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2
        }).format(price);
    };

    if (loading) {
        return <div className="loading">Loading medicines...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="medicine-grid-container">
            <h2>Medicine Inventory</h2>
            {medicines.length === 0 ? (
                <p className="no-results">No medicines found.</p>
            ) : (
                <table className="medicine-grid">
                    <thead>
                        <tr>
                            <th>Medicine Name</th>
                            <th>Brand</th>
                            <th>Expiry Date</th>
                            <th>Quantity</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {medicines.map((medicine) => (
                            <tr key={medicine.id} className={getRowBackgroundColor(medicine)}>
                                <td>{medicine.fullName}</td>
                                <td>{medicine.brand}</td>
                                <td>{formatDate(medicine.expiryDate)}</td>
                                <td>{medicine.quantity}</td>
                                <td>{formatPrice(medicine.price)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
            <div className="legend">
                <div className="legend-item">
                    <span className="color-box expiry-warning"></span>
                    <span>Expires in less than 30 days</span>
                </div>
                <div className="legend-item">
                    <span className="color-box stock-warning"></span>
                    <span>Low stock (less than 10 units)</span>
                </div>
            </div>
        </div>
    );
};

export default MedicineGrid;