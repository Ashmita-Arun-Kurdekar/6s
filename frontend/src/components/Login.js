import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiMail, FiLock, FiLogIn } from 'react-icons/fi';

function Login({ onLogin }) {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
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
        setLoading(true);

        try {
            const response = await axios.post(
                'http://localhost:5000/api/auth/login',
                formData
            );
            
            onLogin(response.data.user, response.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card} className="premium-card scale-in">
                {/* Header */}
                <div style={styles.header}>
                    <div style={styles.logoWrapper} className="pulse">
                        <span style={styles.logoIcon}>🏢</span>
                    </div>
                    <h1 style={styles.title} className="gradient-text">Welcome Back</h1>
                    <p style={styles.subtitle}>Sign in to continue to HostelOps</p>
                </div>

                {/* Error Message */}
                {error && (
                    <div style={styles.errorAlert}>
                        <span style={styles.errorIcon}>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} style={styles.form}>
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

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={styles.inputWrapper}>
                            <FiLock style={styles.inputIcon} />
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                style={styles.input}
                                placeholder="Enter your password"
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
                                <span>Logging in...</span>
                            </div>
                        ) : (
                            <div style={styles.buttonContent}>
                                <FiLogIn />
                                <span>Sign In</span>
                            </div>
                        )}
                    </button>
                </form>

                {/* Footer */}
                <div style={styles.footer}>
                    <p style={styles.footerText}>
                        Don't have an account?{' '}
                        <Link to="/register" style={styles.link}>
                            Create Account
                        </Link>
                    </p>
                </div>

                {/* Decorative Elements */}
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
        maxWidth: '450px',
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
        border: '1px solid #fcc',
        animation: 'fadeIn 0.3s ease'
    },
    errorIcon: {
        fontSize: '18px'
    },
    form: {
        width: '100%'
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
        fontWeight: '600',
        transition: 'color 0.2s'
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

export default Login;