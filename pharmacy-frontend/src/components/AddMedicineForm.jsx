import React, { useState } from 'react';
import { medicineService } from '../services/api';
import './AddMedicineForm.css';

const AddMedicineForm = ({ onMedicineAdded }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        notes: '',
        expiryDate: '',
        quantity: '',
        price: '',
        brand: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear messages when user starts typing
        setError('');
        setSuccess('');
    };

    const validateForm = () => {
        if (!formData.fullName.trim()) return 'Medicine name is required';
        if (!formData.expiryDate) return 'Expiry date is required';
        if (!formData.quantity || formData.quantity <= 0) return 'Quantity must be greater than 0';
        if (!formData.price || formData.price <= 0) return 'Price must be greater than 0';
        if (!formData.brand.trim()) return 'Brand is required';
        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        setSubmitting(true);
        setError('');
        
        try {
            const medicineData = {
                ...formData,
                quantity: parseInt(formData.quantity),
                price: parseFloat(formData.price)
            };
            
            await medicineService.create(medicineData);
            setSuccess('Medicine added successfully!');
            
            // Reset form
            setFormData({
                fullName: '',
                notes: '',
                expiryDate: '',
                quantity: '',
                price: '',
                brand: ''
            });
            
            // Notify parent component
            if (onMedicineAdded) {
                onMedicineAdded();
            }
        } catch (err) {
            setError('Failed to add medicine. Please try again.');
            console.error('Error adding medicine:', err);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="add-medicine-form-container">
            <h2>Add New Medicine</h2>
            
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            
            <form onSubmit={handleSubmit} className="add-medicine-form">
                <div className="form-group">
                    <label htmlFor="fullName">Medicine Name *</label>
                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter medicine name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="brand">Brand *</label>
                    <input
                        type="text"
                        id="brand"
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        placeholder="Enter brand name"
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="expiryDate">Expiry Date *</label>
                        <input
                            type="date"
                            id="expiryDate"
                            name="expiryDate"
                            value={formData.expiryDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="quantity">Quantity *</label>
                        <input
                            type="number"
                            id="quantity"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="Enter quantity"
                            min="1"
                            step="1"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">Price ($) *</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="0.00"
                            min="0.01"
                            step="0.01"
                            required
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="notes">Notes</label>
                    <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Enter additional notes (optional)"
                        rows="3"
                    />
                </div>

                <button 
                    type="submit" 
                    className="submit-button"
                    disabled={submitting}
                >
                    {submitting ? 'Adding...' : 'Add Medicine'}
                </button>
            </form>
        </div>
    );
};

export default AddMedicineForm;