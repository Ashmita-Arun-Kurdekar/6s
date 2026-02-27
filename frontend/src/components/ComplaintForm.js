import React, { useState } from 'react';
import axios from 'axios';
import { FiX, FiCheck, FiAlertCircle } from 'react-icons/fi';

function ComplaintForm({ onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'plumbing',
        priority: 'medium'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const categories = [
        { value: 'plumbing', label: 'Plumbing', icon: '🚰' },
        { value: 'electrical', label: 'Electrical', icon: '⚡' },
        { value: 'carpentry', label: 'Carpentry', icon: '🔨' },
        { value: 'cleaning', label: 'Cleaning', icon: '🧹' },
        { value: 'other', label: 'Other', icon: '📌' }
    ];

    const priorities = [
        { value: 'low', label: 'Low', color: '#28a745' },
        { value: 'medium', label: 'Medium', color: '#ffc107' },
        { value: 'high', label: 'High', color: '#fd7e14' },
        { value: 'urgent', label: 'Urgent', color: '#dc3545' }
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        // Validation
        if (!formData.title || formData.title.length < 5) {
            setError('Title must be at least 5 characters');
            setLoading(false);
            return;
        }
        if (!formData.description || formData.description.length < 10) {
            setError('Description must be at least 10 characters');
            setLoading(false);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            
            const response = await axios.post(
                'http://localhost:5000/api/complaints',
                formData,
                {
                    headers: { 
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            setSuccess('Complaint submitted successfully!');
            setTimeout(() => {
                onSubmit(response.data.complaint);
            }, 1500);

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to submit complaint');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            {error && (
                <div style={styles.errorAlert}>
                    <FiAlertCircle />
                    <span>{error}</span>
                </div>
            )}

            {success && (
                <div style={styles.successAlert}>
                    <FiCheck />
                    <span>{success}</span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={styles.formGroup}>
                    <label style={styles.label}>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        style={styles.input}
                        placeholder="Brief summary of the issue"
                        className="premium-input"
                        disabled={loading}
                        required
                    />
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        style={styles.input}
                        className="premium-input"
                        disabled={loading}
                    >
                        {categories.map(cat => (
                            <option key={cat.value} value={cat.value}>
                                {cat.icon} {cat.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>Priority</label>
                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        style={styles.input}
                        className="premium-input"
                        disabled={loading}
                    >
                        {priorities.map(pri => (
                            <option key={pri.value} value={pri.value}>
                                {pri.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        style={{...styles.input, minHeight: '120px'}}
                        placeholder="Please provide detailed description of the issue..."
                        className="premium-input"
                        disabled={loading}
                        required
                    />
                </div>

                <div style={styles.buttonGroup}>
                    <button 
                        type="button" 
                        onClick={onCancel}
                        style={styles.cancelButton}
                        disabled={loading}
                    >
                        <FiX /> Cancel
                    </button>
                    <button 
                        type="submit" 
                        style={styles.submitButton}
                        className="premium-button"
                        disabled={loading}
                    >
                        {loading ? 'Submitting...' : 'Submit Complaint'}
                    </button>
                </div>
            </form>
        </div>
    );
}

const styles = {
    container: {
        padding: '24px'
    },
    formGroup: {
        marginBottom: '20px'
    },
    label: {
        display: 'block',
        marginBottom: '8px',
        color: '#333',
        fontWeight: '600',
        fontSize: '14px'
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        fontSize: '14px',
        fontFamily: 'inherit'
    },
    buttonGroup: {
        display: 'flex',
        gap: '12px',
        marginTop: '24px'
    },
    submitButton: {
        flex: 2,
        padding: '12px',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
    },
    cancelButton: {
        flex: 1,
        padding: '12px',
        background: '#6c757d',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        transition: 'background 0.2s'
    },
    errorAlert: {
        background: '#fee',
        color: '#c33',
        padding: '12px 16px',
        borderRadius: '8px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        border: '1px solid #fcc'
    },
    successAlert: {
        background: '#d4edda',
        color: '#155724',
        padding: '12px 16px',
        borderRadius: '8px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        border: '1px solid #c3e6cb'
    }
};

export default ComplaintForm;