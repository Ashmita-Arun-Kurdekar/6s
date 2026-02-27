import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiUser, FiMail, FiLock, FiCheck, FiHome, FiUserPlus } from 'react-icons/fi';

function Register({ onLogin }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        roomNumber: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                'http://localhost:5000/api/auth/register',
                {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    roomNumber: formData.roomNumber
                }
            );
            
            onLogin(response.data.user, response.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card} className="premium-card scale-in">
                <div style={styles.header}>
                    <div style={styles.logoWrapper} className="pulse">
                        <span style={styles.logoIcon}>🏢</span>
                    </div>
                    <h1 style={styles.title} className="gradient-text">Create Account</h1>
                    <p style={styles.subtitle}>Join HostelOps today</p>
                </div>

                {error && (
                    <div style={styles.errorAlert}>
                        <span style={styles.errorIcon}>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Full Name</label>
                        <div style={styles.inputWrapper}>
                            <FiUser style={styles.inputIcon} />
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                style={styles.input}
                                placeholder="Enter your full name"
                                className="premium-input"
                                required
                            />
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Email Address</label>
                        <div style={styles.inputWrapper}>
                            <FiMail style={styles.inputIcon} />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                style={styles.input}
                                placeholder="Enter your email"
                                className="premium-input"
                                required
                            />
                        </div>
                    </div>

                    <div style={styles.row}>
                        <div style={styles.halfInput}>
                            <label style={styles.label}>Password</label>
                            <div style={styles.inputWrapper}>
                                <FiLock style={styles.inputIcon} />
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    style={styles.input}
                                    placeholder="Password"
                                    className="premium-input"
                                    required
                                />
                            </div>
                        </div>

                        <div style={styles.halfInput}>
                            <label style={styles.label}>Confirm</label>
                            <div style={styles.inputWrapper}>
                                <FiCheck style={styles.inputIcon} />
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    style={styles.input}
                                    placeholder="Confirm"
                                    className="premium-input"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Room Number</label>
                        <div style={styles.inputWrapper}>
                            <FiHome style={styles.inputIcon} />
                            <input
                                type="text"
                                name="roomNumber"
                                value={formData.roomNumber}
                                onChange={handleChange}
                                style={styles.input}
                                placeholder="e.g., A-101"
                                className="premium-input"
                                required
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        style={styles.button}
                        className="premium-button"
                        disabled={loading}
                    >
                        {loading ? (
                            <div style={styles.buttonContent}>
                                <div className="premium-spinner" style={styles.smallSpinner}></div>
                                <span>Creating Account...</span>
                            </div>
                        ) : (
                            <div style={styles.buttonContent}>
                                <FiUserPlus />
                                <span>Create Account</span>
                            </div>
                        )}
                    </button>
                </form>

                <div style={styles.footer}>
                    <p style={styles.footerText}>
                        Already have an account?{' '}
                        <Link to="/login" style={styles.link}>
                            Sign In
                        </Link>
                    </p>
                </div>

                <div style={styles.decorCircle1} className="float"></div>
                <div style={styles.decorCircle2} className="float"></div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        animation: 'fadeIn 0.5s ease'
    },
    card: {
        background: 'white',
        borderRadius: '30px',
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.3)',
        width: '100%',
        maxWidth: '500px',
        padding: '40px',
        position: 'relative',
        overflow: 'hidden'
    },
    header: {
        textAlign: 'center',
        marginBottom: '30px'
    },
    logoWrapper: {
        width: '80px',
        height: '80px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '0 auto 20px',
        boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)'
    },
    logoIcon: {
        fontSize: '40px',
        color: 'white'
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        marginBottom: '10px'
    },
    subtitle: {
        color: '#666',
        fontSize: '14px'
    },
    errorAlert: {
        background: '#fee',
        color: '#c33',
        padding: '12px 16px',
        borderRadius: '12px',
        marginBottom: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        border: '1px solid #fcc'
    },
    errorIcon: {
        fontSize: '18px'
    },
    form: {
        width: '100%'
    },
    row: {
        display: 'flex',
        gap: '15px',
        marginBottom: '20px'
    },
    halfInput: {
        flex: 1
    },
    inputGroup: {
        marginBottom: '20px'
    },
    label: {
        display: 'block',
        marginBottom: '8px',
        color: '#555',
        fontWeight: '600',
        fontSize: '14px'
    },
    inputWrapper: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center'
    },
    inputIcon: {
        position: 'absolute',
        left: '15px',
        color: '#667eea',
        fontSize: '18px',
        zIndex: 1
    },
    input: {
        width: '100%',
        padding: '14px 14px 14px 45px',
        border: '2px solid #e0e0e0',
        borderRadius: '12px',
        fontSize: '15px',
        transition: 'all 0.3s',
        outline: 'none'
    },
    button: {
        width: '100%',
        marginTop: '10px'
    },
    buttonContent: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px'
    },
    smallSpinner: {
        width: '20px',
        height: '20px',
        border: '2px solid rgba(255,255,255,0.3)',
        borderTop: '2px solid white'
    },
    footer: {
        marginTop: '30px',
        textAlign: 'center',
        paddingTop: '20px',
        borderTop: '1px solid #e0e0e0'
    },
    footerText: {
        color: '#666',
        fontSize: '14px'
    },
    link: {
        color: '#667eea',
        textDecoration: 'none',
        fontWeight: '600'
    },
    decorCircle1: {
        position: 'absolute',
        top: '-50px',
        right: '-50px',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(102,126,234,0.1) 0%, transparent 70%)',
        borderRadius: '50%'
    },
    decorCircle2: {
        position: 'absolute',
        bottom: '-50px',
        left: '-50px',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(118,75,162,0.1) 0%, transparent 70%)',
        borderRadius: '50%'
    }
};

export default Register;