import React, { useState, useEffect } from 'react';
import { FiUsers, FiClock, FiCheckCircle, FiAlertCircle, FiFilter, FiX } from 'react-icons/fi';
import axios from 'axios';

function AdminDashboard({ user }) {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        status: '',
        category: '',
        priority: ''
    });
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        inProgress: 0,
        resolved: 0,
        urgent: 0
    });
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [updateData, setUpdateData] = useState({
        status: '',
        remarks: '',
        assignedTo: ''
    });

    useEffect(() => {
        fetchComplaints();
    }, [filters]);

    const fetchComplaints = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const queryParams = new URLSearchParams();
            if (filters.status) queryParams.append('status', filters.status);
            if (filters.category) queryParams.append('category', filters.category);
            if (filters.priority) queryParams.append('priority', filters.priority);
            
            const response = await axios.get(`http://localhost:5000/api/complaints/all?${queryParams}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            setComplaints(response.data.complaints);
            setStats(response.data.stats);
        } catch (error) {
            console.error('Error fetching complaints:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const clearFilters = () => {
        setFilters({
            status: '',
            category: '',
            priority: ''
        });
    };

    const handleComplaintClick = (complaint) => {
        setSelectedComplaint(complaint);
        setUpdateData({
            status: complaint.status,
            remarks: complaint.remarks || '',
            assignedTo: complaint.assignedTo || ''
        });
    };

    const handleUpdateChange = (e) => {
        setUpdateData({
            ...updateData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdateSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:5000/api/complaints/${selectedComplaint._id}`, updateData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            setSelectedComplaint(null);
            fetchComplaints();
        } catch (error) {
            console.error('Error updating complaint:', error);
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'pending': return '#ffc107';
            case 'in-progress': return '#17a2b8';
            case 'resolved': return '#28a745';
            case 'rejected': return '#dc3545';
            default: return '#6c757d';
        }
    };

    const getPriorityColor = (priority) => {
        switch(priority) {
            case 'low': return '#28a745';
            case 'medium': return '#ffc107';
            case 'high': return '#fd7e14';
            case 'urgent': return '#dc3545';
            default: return '#6c757d';
        }
    };

    const getCategoryIcon = (category) => {
        switch(category) {
            case 'plumbing': return '🚰';
            case 'electrical': return '⚡';
            case 'carpentry': return '🔨';
            case 'cleaning': return '🧹';
            case 'other': return '📌';
            default: return '📋';
        }
    };

    return (
        <div style={styles.container} className="fade-in">
            {/* Welcome Section */}
            <div style={styles.welcomeSection}>
                <div>
                    <h1 style={styles.greeting}>Admin Dashboard</h1>
                    <p style={styles.subtitle}>Welcome back, {user?.name}</p>
                </div>
                <div style={styles.dateBadge}>
                    {new Date().toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    })}
                </div>
            </div>

            {/* Stats Cards */}
            <div style={styles.statsGrid}>
                <div style={styles.statCard} className="premium-card">
                    <div style={styles.statIcon}><FiUsers /></div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>Total</span>
                        <span style={styles.statValue}>{stats.total}</span>
                    </div>
                </div>
                <div style={styles.statCard} className="premium-card">
                    <div style={styles.statIcon}><FiClock /></div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>Pending</span>
                        <span style={styles.statValue}>{stats.pending}</span>
                    </div>
                </div>
                <div style={styles.statCard} className="premium-card">
                    <div style={styles.statIcon}><FiAlertCircle /></div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>In Progress</span>
                        <span style={styles.statValue}>{stats.inProgress}</span>
                    </div>
                </div>
                <div style={styles.statCard} className="premium-card">
                    <div style={styles.statIcon}><FiCheckCircle /></div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>Resolved</span>
                        <span style={styles.statValue}>{stats.resolved}</span>
                    </div>
                </div>
                <div style={styles.statCard} className="premium-card">
                    <div style={styles.statIcon}>⚠️</div>
                    <div style={styles.statContent}>
                        <span style={styles.statLabel}>Urgent</span>
                        <span style={styles.statValue}>{stats.urgent}</span>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div style={styles.filtersSection} className="premium-card">
                <div style={styles.filterHeader}>
                    <FiFilter /> Filter Complaints
                </div>
                <div style={styles.filterGrid}>
                    <select
                        name="status"
                        value={filters.status}
                        onChange={handleFilterChange}
                        style={styles.filterSelect}
                        className="premium-input"
                    >
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="rejected">Rejected</option>
                    </select>

                    <select
                        name="category"
                        value={filters.category}
                        onChange={handleFilterChange}
                        style={styles.filterSelect}
                        className="premium-input"
                    >
                        <option value="">All Categories</option>
                        <option value="plumbing">Plumbing</option>
                        <option value="electrical">Electrical</option>
                        <option value="carpentry">Carpentry</option>
                        <option value="cleaning">Cleaning</option>
                        <option value="other">Other</option>
                    </select>

                    <select
                        name="priority"
                        value={filters.priority}
                        onChange={handleFilterChange}
                        style={styles.filterSelect}
                        className="premium-input"
                    >
                        <option value="">All Priorities</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                    </select>

                    <button onClick={clearFilters} style={styles.clearButton} className="premium-button">
                        <FiX /> Clear
                    </button>
                </div>
            </div>

            {/* Complaints Table */}
            <div style={styles.tableContainer} className="premium-card">
                <h3 style={styles.tableTitle}>Complaint Management</h3>
                
                {loading ? (
                    <div style={styles.loadingContainer}>
                        <div className="premium-spinner"></div>
                        <p>Loading complaints...</p>
                    </div>
                ) : (
                    <div style={styles.tableWrapper}>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={styles.th}>ID</th>
                                    <th style={styles.th}>Student</th>
                                    <th style={styles.th}>Room</th>
                                    <th style={styles.th}>Category</th>
                                    <th style={styles.th}>Title</th>
                                    <th style={styles.th}>Priority</th>
                                    <th style={styles.th}>Status</th>
                                    <th style={styles.th}>Date</th>
                                    <th style={styles.th}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {complaints.length === 0 ? (
                                    <tr>
                                        <td colSpan="9" style={styles.noData}>
                                            No complaints found
                                        </td>
                                    </tr>
                                ) : (
                                    complaints.map((complaint) => (
                                        <tr key={complaint._id} style={styles.tableRow}>
                                            <td style={styles.td}>#{complaint._id.slice(-6)}</td>
                                            <td style={styles.td}>
                                                <div style={styles.studentInfo}>
                                                    <strong>{complaint.student?.name}</strong>
                                                    <small>{complaint.student?.email}</small>
                                                </div>
                                            </td>
                                            <td style={styles.td}>{complaint.student?.roomNumber}</td>
                                            <td style={styles.td}>
                                                {getCategoryIcon(complaint.category)} {complaint.category}
                                            </td>
                                            <td style={styles.td}>{complaint.title}</td>
                                            <td style={styles.td}>
                                                <span style={{
                                                    ...styles.badge,
                                                    background: getPriorityColor(complaint.priority)
                                                }}>
                                                    {complaint.priority}
                                                </span>
                                            </td>
                                            <td style={styles.td}>
                                                <span style={{
                                                    ...styles.badge,
                                                    background: getStatusColor(complaint.status)
                                                }}>
                                                    {complaint.status}
                                                </span>
                                            </td>
                                            <td style={styles.td}>
                                                {new Date(complaint.createdAt).toLocaleDateString()}
                                            </td>
                                            <td style={styles.td}>
                                                <button 
                                                    onClick={() => handleComplaintClick(complaint)}
                                                    style={styles.actionButton}
                                                    className="premium-button"
                                                >
                                                    Update
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Update Modal */}
            {selectedComplaint && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modalContent} className="scale-in">
                        <div style={styles.modalHeader}>
                            <h3 style={styles.modalTitle}>Update Complaint</h3>
                            <button 
                                onClick={() => setSelectedComplaint(null)}
                                style={styles.modalClose}
                            >
                                ×
                            </button>
                        </div>
                        
                        <div style={styles.modalBody}>
                            <div style={styles.complaintDetails}>
                                <p><strong>Complaint:</strong> {selectedComplaint.title}</p>
                                <p><strong>From:</strong> {selectedComplaint.student?.name}</p>
                                <p><strong>Description:</strong> {selectedComplaint.description}</p>
                            </div>

                            <form onSubmit={handleUpdateSubmit}>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Status</label>
                                    <select
                                        name="status"
                                        value={updateData.status}
                                        onChange={handleUpdateChange}
                                        style={styles.input}
                                        className="premium-input"
                                        required
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="resolved">Resolved</option>
                                        <option value="rejected">Rejected</option>
                                    </select>
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Assign To</label>
                                    <input
                                        type="text"
                                        name="assignedTo"
                                        value={updateData.assignedTo}
                                        onChange={handleUpdateChange}
                                        style={styles.input}
                                        className="premium-input"
                                        placeholder="Staff name"
                                    />
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Remarks</label>
                                    <textarea
                                        name="remarks"
                                        value={updateData.remarks}
                                        onChange={handleUpdateChange}
                                        style={{...styles.input, minHeight: '80px'}}
                                        className="premium-input"
                                        placeholder="Add remarks..."
                                    />
                                </div>

                                <div style={styles.modalFooter}>
                                    <button 
                                        type="button" 
                                        onClick={() => setSelectedComplaint(null)}
                                        style={styles.cancelButton}
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit" 
                                        style={styles.updateButton}
                                        className="premium-button"
                                    >
                                        Update
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '20px'
    },
    welcomeSection: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        padding: '20px',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        border: '1px solid rgba(255,255,255,0.2)'
    },
    greeting: {
        fontSize: '28px',
        fontWeight: '700',
        color: 'white',
        marginBottom: '5px'
    },
    subtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: '14px'
    },
    dateBadge: {
        padding: '8px 16px',
        background: 'rgba(255,255,255,0.2)',
        borderRadius: '40px',
        color: 'white',
        fontSize: '14px',
        fontWeight: '500'
    },
    statsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
    },
    statCard: {
        padding: '20px',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        background: 'white'
    },
    statIcon: {
        width: '48px',
        height: '48px',
        borderRadius: '12px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '24px'
    },
    statContent: {
        display: 'flex',
        flexDirection: 'column'
    },
    statLabel: {
        fontSize: '13px',
        color: '#666',
        marginBottom: '4px'
    },
    statValue: {
        fontSize: '24px',
        fontWeight: '700',
        color: '#333'
    },
    filtersSection: {
        padding: '20px',
        marginBottom: '30px',
        background: 'white'
    },
    filterHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '16px',
        fontWeight: '600',
        color: '#333',
        marginBottom: '15px'
    },
    filterGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '15px'
    },
    filterSelect: {
        width: '100%'
    },
    clearButton: {
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px'
    },
    tableContainer: {
        padding: '24px',
        background: 'white'
    },
    tableTitle: {
        fontSize: '18px',
        color: '#333',
        marginBottom: '20px'
    },
    tableWrapper: {
        overflowX: 'auto'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse'
    },
    th: {
        textAlign: 'left',
        padding: '12px',
        background: '#f8f9fa',
        color: '#495057',
        fontWeight: '600',
        fontSize: '14px',
        borderBottom: '2px solid #dee2e6'
    },
    td: {
        padding: '12px',
        borderBottom: '1px solid #e9ecef',
        fontSize: '14px'
    },
    studentInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
    },
    badge: {
        padding: '4px 8px',
        borderRadius: '12px',
        color: 'white',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'capitalize',
        display: 'inline-block'
    },
    actionButton: {
        padding: '6px 12px',
        fontSize: '12px'
    },
    noData: {
        textAlign: 'center',
        padding: '40px',
        color: '#999'
    },
    loadingContainer: {
        textAlign: 'center',
        padding: '60px',
        color: '#666'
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
        zIndex: 1000
    },
    modalContent: {
        background: 'white',
        borderRadius: '20px',
        width: '90%',
        maxWidth: '500px',
        maxHeight: '90vh',
        overflow: 'auto'
    },
    modalHeader: {
        padding: '20px',
        borderBottom: '1px solid #e0e0e0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    modalTitle: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#333',
        margin: 0
    },
    modalClose: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#999'
    },
    modalBody: {
        padding: '20px'
    },
    complaintDetails: {
        background: '#f8f9fa',
        padding: '15px',
        borderRadius: '8px',
        marginBottom: '20px'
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
        padding: '10px 12px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        fontSize: '14px'
    },
    modalFooter: {
        display: 'flex',
        gap: '10px',
        marginTop: '20px'
    },
    cancelButton: {
        flex: 1,
        padding: '12px',
        background: '#6c757d',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '14px',
        cursor: 'pointer'
    },
    updateButton: {
        flex: 1,
        padding: '12px'
    }
};

export default AdminDashboard;