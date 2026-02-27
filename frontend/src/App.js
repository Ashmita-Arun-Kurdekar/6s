import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// Remove these two lines
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// Components
import Login from './components/Login';
import Register from './components/Register';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';
import Navbar from './components/Navbar';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (token && userData) {
            try {
                setUser(JSON.parse(userData));
            } catch (e) {
                console.error('Error parsing user data');
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    }, []);

    const handleLogin = (userData, token) => {
        setUser(userData);
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        
        // Remove toast - just use console log
        console.log(`✅ Welcome back, ${userData.name}!`);
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        // Remove toast - just use console log
        console.log('👋 Logged out successfully');
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
        document.body.classList.toggle('dark-theme');
    };

    if (loading) {
        return (
            <div style={styles.loadingContainer}>
                <div className="interactive-loader">
                    <div className="loader-spinner"></div>
                    <div className="loader-text">Loading HostelOps...</div>
                    <div className="loader-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Router>
            <div style={{
                ...styles.app,
                background: theme === 'light' 
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #8b5cf6 100%)'
                    : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
            }}>
                {/* Animated Background with Particles */}
                <div style={styles.background}>
                    <div style={styles.gradientOverlay}></div>
                    <div className="particle particle1"></div>
                    <div className="particle particle2"></div>
                    <div className="particle particle3"></div>
                    <div className="particle particle4"></div>
                    <div className="particle particle5"></div>
                </div>

                {/* Theme Toggle */}
                {user && (
                    <button onClick={toggleTheme} style={styles.themeToggle} className="theme-btn">
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                )}

                {/* Navbar */}
                {user && <Navbar user={user} onLogout={handleLogout} />}

                {/* Main Content */}
                <div style={user ? styles.mainContent : styles.fullPageContent}>
                    <Routes>
                        <Route path="/login" element={
                            user ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />
                        } />
                        <Route path="/register" element={
                            user ? <Navigate to="/dashboard" /> : <Register onLogin={handleLogin} />
                        } />
                        <Route path="/dashboard" element={
                            user ? (
                                user.role === 'admin' ? 
                                    <AdminDashboard user={user} /> : 
                                    <StudentDashboard user={user} />
                            ) : <Navigate to="/login" />
                        } />
                        <Route path="/" element={<Navigate to="/login" />} />
                        <Route path="*" element={<Navigate to="/login" />} />
                    </Routes>
                </div>

                {/* Remove the ToastContainer component */}
                {/* <ToastContainer ... /> */}

            </div>
        </Router>
    );
}

const styles = {
    app: {
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        transition: 'background 0.5s ease'
    },
    background: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundSize: '400% 400%',
        animation: 'gradientBG 15s ease infinite',
        zIndex: -2
    },
    gradientOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)'
    },
    mainContent: {
        position: 'relative',
        zIndex: 1,
        padding: '24px',
        minHeight: 'calc(100vh - 80px)',
        animation: 'fadeIn 0.5s ease'
    },
    fullPageContent: {
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        animation: 'fadeIn 0.5s ease'
    },
    loadingContainer: {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    themeToggle: {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.2)',
        backdropFilter: 'blur(10px)',
        border: '2px solid rgba(255,255,255,0.3)',
        color: 'white',
        fontSize: '24px',
        cursor: 'pointer',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
    }
};

// Add interactive CSS (keep all your animations)
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes gradientBG {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideIn {
        from { transform: translateX(-100%); }
        to { transform: translateX(0); }
    }

    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }

    @keyframes float {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(5deg); }
    }

    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }

    @keyframes shimmer {
        0% { background-position: -1000px 0; }
        100% { background-position: 1000px 0; }
    }

    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }

    @keyframes ripple {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(4); opacity: 0; }
    }

    /* Interactive Loader */
    .interactive-loader {
        text-align: center;
        color: white;
    }

    .loader-spinner {
        width: 60px;
        height: 60px;
        border: 4px solid rgba(255,255,255,0.3);
        border-top: 4px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
        box-shadow: 0 0 20px rgba(255,255,255,0.3);
    }

    .loader-text {
        font-size: 20px;
        font-weight: 500;
        margin-bottom: 10px;
        animation: pulse 2s infinite;
    }

    .loader-dots {
        display: flex;
        justify-content: center;
        gap: 8px;
    }

    .loader-dots span {
        width: 10px;
        height: 10px;
        background: white;
        border-radius: 50%;
        animation: bounce 1s infinite;
    }

    .loader-dots span:nth-child(2) { animation-delay: 0.2s; }
    .loader-dots span:nth-child(3) { animation-delay: 0.4s; }

    /* Particles */
    .particle {
        position: absolute;
        background: rgba(255,255,255,0.1);
        border-radius: 50%;
        pointer-events: none;
    }

    .particle1 {
        top: 10%;
        left: 5%;
        width: 300px;
        height: 300px;
        animation: float 20s infinite;
    }

    .particle2 {
        bottom: 20%;
        right: 10%;
        width: 400px;
        height: 400px;
        animation: float 25s infinite reverse;
    }

    .particle3 {
        top: 40%;
        right: 20%;
        width: 200px;
        height: 200px;
        animation: pulse 4s infinite;
    }

    .particle4 {
        bottom: 30%;
        left: 15%;
        width: 150px;
        height: 150px;
        animation: float 15s infinite 2s;
    }

    .particle5 {
        top: 60%;
        left: 30%;
        width: 100px;
        height: 100px;
        animation: pulse 3s infinite 1s;
    }

    /* Theme Toggle Button */
    .theme-btn:hover {
        transform: scale(1.1) rotate(180deg);
        background: rgba(255,255,255,0.3);
    }

    /* Dark Theme */
    .dark-theme {
        background: #1a1a2e !important;
        color: #e0e0e0;
    }

    .dark-theme .premium-card {
        background: rgba(30, 30, 46, 0.95);
        color: #e0e0e0;
    }

    /* Interactive Card Effects */
    .premium-card {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        cursor: pointer;
        position: relative;
        overflow: hidden;
    }

    .premium-card::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        transform: translate(-50%, -50%);
        transition: width 0.6s, height 0.6s;
    }

    .premium-card:active::before {
        width: 300px;
        height: 300px;
    }

    .premium-card:hover {
        transform: translateY(-5px) scale(1.02);
        box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
    }

    /* Interactive Button */
    .premium-button {
        position: relative;
        overflow: hidden;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .premium-button::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255,255,255,0.3);
        transform: translate(-50%, -50%);
        transition: width 0.6s, height 0.6s;
    }

    .premium-button:hover::after {
        width: 300px;
        height: 300px;
    }

    .premium-button:active {
        transform: scale(0.95);
    }

    /* Interactive Input */
    .premium-input {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .premium-input:focus {
        transform: scale(1.02) translateY(-2px);
        box-shadow: 0 10px 20px rgba(102, 126, 234, 0.2);
    }

    .premium-input:hover {
        border-color: #667eea;
        transform: translateY(-1px);
    }

    /* Remove Toast Customization section */
    /* .toast-success { ... } */
    /* .toast-info { ... } */

    /* Ripple Effect */
    .ripple {
        position: relative;
        overflow: hidden;
    }

    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255,255,255,0.5);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }

    /* Shimmer Loading */
    .shimmer-loading {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 1000px 100%;
        animation: shimmer 2s infinite;
        border-radius: 4px;
    }

    /* Interactive List Items */
    .list-item {
        transition: all 0.3s ease;
    }

    .list-item:hover {
        transform: translateX(10px);
        background: rgba(102, 126, 234, 0.1);
    }

    /* Scrollbar Animation */
    ::-webkit-scrollbar-thumb {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 5px;
        transition: all 0.3s ease;
    }

    ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
        transform: scale(1.1);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
        .particle1, .particle2, .particle3 {
            opacity: 0.5;
        }
        
        .premium-card:hover {
            transform: translateY(-3px) scale(1.01);
        }
    }
`;
document.head.appendChild(styleSheet);

export default App;