import React, { useState, useEffect, useRef } from 'react';
import { FiPlus, FiClock, FiCheckCircle, FiAlertCircle, FiTrendingUp, FiRefreshCw } from 'react-icons/fi';
import { toast } from 'react-toastify';
import axios from 'axios';
import ComplaintForm from './ComplaintForm';
import ComplaintList from './ComplaintList';

function StudentDashboard({ user }) {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        inProgress: 0,
        resolved: 0
    });
    const [quickStats, setQuickStats] = useState({
        avgResponseTime: '2.5 days',
        satisfaction: '94%',
        activeStaff: '3'
    });

    const dashboardRef = useRef(null);

    const fetchComplaints = async (showRefreshToast = false) => {
        if (showRefreshToast) setRefreshing(true);
        setLoading(true);
        
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:5000/api/complaints/my-complaints', {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            const complaintsData = response.data.complaints || response.data;
            setComplaints(complaintsData);
            
            // Calculate stats
            const newStats = {
                total: complaintsData.length,
                pending: complaintsData.filter(c => c.status === 'pending').length,
                inProgress: complaintsData.filter(c => c.status === 'in-progress').length,
                resolved: complaintsData.filter(c => c.status === 'resolved').length
            };
            setStats(newStats);

            if (showRefreshToast) {
                toast.info('📊 Dashboard updated!', {
                    position: "top-right",
                    autoClose: 2000,
                    className: 'toast-info'
                });
            }
        } catch (error) {
            console.error('Error fetching complaints:', error);
            toast.error('Failed to refresh data', {
                position: "top-right",
                autoClose: 3000
            });
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
        
        // Auto-refresh every 30 seconds
        const interval = setInterval(() => {
            fetchComplaints(true);
        }, 30000);
        
        return () => clearInterval(interval);
    }, []);

    const handleComplaintSubmitted = (newComplaint) => {
        setShowForm(false);
        if (newComplaint) {
            setComplaints(prev => [newComplaint, ...prev]);
            setStats(prev => ({
                total: prev.total + 1,
                pending: prev.pending + 1,
                inProgress: prev.inProgress,
                resolved: prev.resolved
            }));
            
            toast.success('✨ Complaint submitted successfully!', {
                position: "top-right",
                autoClose: 3000,
                className: 'toast-success',
                icon: '🎉'
            });
        }
    };

    const handleRefresh = () => {
        fetchComplaints(true);
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const getRandomMotivation = () => {
        const messages = [
            'Making your campus better, one complaint at a time!',
            'Your feedback helps us improve!',
            'We\'re here to help 24/7!',
            'Thank you for being proactive!',
            'Together we build a better hostel!'
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    };

    return (
        <div ref={dashboardRef} style={styles.container} className="fade-in">
            {/* Welcome Section with Interactive Elements */}
            <div style={styles.welcomeSection} className="premium-card">
                <div style={styles.welcomeLeft}>
                    <div style={styles.greetingWrapper}>
                        <h1 style={styles.greeting}>{getGreeting()}, {user?.name}!</h1>
                        <button 
                            onClick={handleRefresh} 
                            style={{
                                ...styles.refreshBtn,
                                animation: refreshing ? 'spin 1s linear infinite' : 'none'
                            }}
                            className="premium-button"
                        >
                            <FiRefreshCw />
                        </button>
                    </div>
                    <p style={styles.motivation}>{getRandomMotivation()}</p>
                    <p style={styles.subtitle}>Room {user?.roomNumber} • Student Dashboard</p>
                </div>
                <div style={styles.welcomeRight}>
                    <div style={styles.dateBadge} className="pulse">
                        {new Date().toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                        })}
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div style={styles.quickStats}>
                <div style={styles.quickStatItem} className="premium-card">
                    <span style={styles.quickStatLabel}>Avg. Response</span>
                    <span style={styles.quickStatValue}>{quickStats.avgResponseTime}</span>
                </div>
                <div style={styles.quickStatItem} className="premium-card">
                    <span style={styles.quickStatLabel}>Satisfaction</span>
                    <span style={styles.quickStatValue}>{quickStats.satisfaction}</span>
                </div>
                <div style={styles.quickStatItem} className="premium-card">
                    <span style={styles.quickStatLabel}>Active Staff</span>
                    <span style={styles.quickStatValue}>{quickStats.activeStaff}</span>
                </div>
            </div>

            {/* Stats Cards with Interactive Hover */}
            <div style={styles.statsGrid}>
                <div 
                    style={styles.statCard} 
                    className="premium-card"
                    onClick={() => toast.info(`Total: ${stats.total} complaints`)}
                >
                    <div style={styles.statIcon}><FiTrendingUp /></div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>Total Complaints</span>
                        <span style={styles.statValue}>{stats.total}</span>
                    </div>
                </div>
                <div 
                    style={styles.statCard} 
                    className="premium-card"
                    onClick={() => toast.info(`Pending: ${stats.pending} complaints`)}
                >
                    <div style={styles.statIcon}><FiClock /></div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>Pending</span>
                        <span style={styles.statValue}>{stats.pending}</span>
                    </div>
                </div>
                <div 
                    style={styles.statCard} 
                    className="premium-card"
                    onClick={() => toast.info(`In Progress: ${stats.inProgress} complaints`)}
                >
                    <div style={styles.statIcon}><FiAlertCircle /></div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>In Progress</span>
                        <span style={styles.statValue}>{stats.inProgress}</span>
                    </div>
                </div>
                <div 
                    style={styles.statCard} 
                    className="premium-card"
                    onClick={() => toast.success(`Resolved: ${stats.resolved} complaints!`)}
                >
                    <div style={styles.statIcon}><FiCheckCircle /></div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>Resolved</span>
                        <span style={styles.statValue}>{stats.resolved}</span>
                    </div>
                </div>
            </div>

            {/* Interactive Action Button */}
            <div style={styles.actionBar}>
                <button 
                    onClick={() => setShowForm(true)}
                    style={styles.newButton}
                    className="premium-button"
                >
                    <FiPlus style={styles.buttonIcon} />
                    <span>New Complaint</span>
                    <div style={styles.buttonRipple}></div>
                </button>
            </div>

            {/* Complaint Form Modal with Animation */}
            {showForm && (
                <div style={styles.modalOverlay} onClick={() => setShowForm(false)}>
                    <div 
                        style={styles.modalContent} 
                        className="scale-in"
                        onClick={e => e.stopPropagation()}
                    >
                        <div style={styles.modalHeader}>
                            <h2 style={styles.modalTitle}>Submit New Complaint</h2>
                            <button 
                                onClick={() => setShowForm(false)}
                                style={styles.modalClose}
                                className="premium-button"
                            >
                                ×
                            </button>
                        </div>
                        <ComplaintForm 
                            onSubmit={handleComplaintSubmitted}
                            onCancel={() => setShowForm(false)}
                        />
                    </div>
                </div>
            )}

            {/* Complaints List with Interactive Elements */}
            <div style={styles.listSection} className="premium-card">
                <div style={styles.listHeader}>
                    <h2 style={styles.sectionTitle}>My Complaints</h2>
                    <span style={styles.complaintCount}>{complaints.length} total</span>
                </div>
                {loading ? (
                    <div style={styles.loadingContainer}>
                        <div className="premium-spinner"></div>
                        <p>Loading your complaints...</p>
                    </div>
                ) : (
                    <ComplaintList complaints={complaints} />
                )}
            </div>

            {/* Floating Action Button for Mobile */}
            <button 
                style={styles.fab}
                onClick={() => setShowForm(true)}
                className="premium-button pulse"
            >
                <FiPlus />
            </button>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px'
    },
    welcomeSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        padding: '24px',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px solid rgba(255,255,255,0.2)',
        cursor: 'pointer'
    },
    welcomeLeft: {
        flex: 1
    },
    greetingWrapper: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '10px'
    },
    greeting: {
        fontSize: '28px',
        fontWeight: '700',
        color: 'white',
        margin: 0
    },
    refreshBtn: {
        background: 'rgba(255,255,255,0.2)',
        border: 'none',
        borderRadius: '50%',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '18px',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
    },
    motivation: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: '16px',
        marginBottom: '5px',
        fontStyle: 'italic'
    },
    subtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: '14px'
    },
    welcomeRight: {
        display: 'flex',
        alignItems: 'center'
    },
    dateBadge: {
        padding: '10px 20px',
        background: 'rgba(255,255,255,0.2)',
        borderRadius: '40px',
        color: 'white',
        fontSize: '14px',
        fontWeight: '500'
    },
    quickStats: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '15px',
        marginBottom: '25px'
    },
    quickStatItem: {
        padding: '15px',
        borderRadius: '15px',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '5px',
        cursor: 'pointer',
        transition: 'all 0.3s ease'
    },
    quickStatLabel: {
        fontSize: '12px',
        color: 'rgba(255,255,255,0.7)',
        textTransform: 'uppercase'
    },
    quickStatValue: {
        fontSize: '18px',
        fontWeight: '700',
        color: 'white'
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '25px'
    },
    statCard: {
        padding: '20px',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        background: 'white',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    statIcon: {
        width: '50px',
        height: '50px',
        borderRadius: '15px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px',
        transition: 'all 0.3s ease'
    },
    statContent: {
        display: 'flex',
        flexDirection: 'column'
    },
    statLabel: {
        fontSize: '14px',
        color: '#666',
        marginBottom: '4px'
    },
    statValue: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#333'
    },
    actionBar: {
        marginBottom: '25px',
        textAlign: 'center'
    },
    newButton: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        padding: '15px 40px',
        fontSize: '18px',
        position: 'relative',
        overflow: 'hidden'
    },
    buttonIcon: {
        fontSize: '24px',
        transition: 'transform 0.3s ease'
    },
    buttonRipple: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '0',
        height: '0',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.3)',
        transform: 'translate(-50%, -50%)',
        transition: 'width 0.6s, height 0.6s'
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        animation: 'fadeIn 0.3s ease'
    },
    modalContent: {
        background: 'white',
        borderRadius: '24px',
        width: '90%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 30px 60px rgba(0,0,0,0.3)'
    },
    modalHeader: {
        padding: '20px 24px',
        borderBottom: '1px solid #e0e0e0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    modalTitle: {
        fontSize: '20px',
        fontWeight: '600',
        color: '#333',
        margin: 0
    },
    modalClose: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#999',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s'
    },
    listSection: {
        background: 'white',
        borderRadius: '20px',
        padding: '24px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    },
    listHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        paddingBottom: '10px',
        borderBottom: '2px solid #f0f0f0'
    },
    sectionTitle: {
        fontSize: '20px',
        color: '#333',
        margin: 0
    },
    complaintCount: {
        background: '#667eea',
        color: 'white',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: '600'
    },
    loadingContainer: {
        textAlign: 'center',
        padding: '40px',
        color: '#666'
    },
    fab: {
        position: 'fixed',
        bottom: '80px',
        right: '20px',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        fontSize: '24px',
        display: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
        zIndex: 100
    }
};

// Responsive styles
const mediaStyles = `
    @media (max-width: 768px) {
        .quickStats {
            grid-template-columns: 1fr !important;
        }
        .fab {
            display: flex !important;
        }
        .newButton {
            display: none !important;
        }
        .welcomeSection {
            flex-direction: column;
            text-align: center;
            gap: 15px;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = mediaStyles;
document.head.appendChild(styleSheet);

export default StudentDashboard;