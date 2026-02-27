import React, { useState } from 'react';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';

function ComplaintList({ complaints }) {
    const [expandedId, setExpandedId] = useState(null);
    const [filter, setFilter] = useState('all');

    const getStatusColor = (status) => {
        switch(status) {
            case 'pending': return { bg: '#fff3cd', color: '#856404', border: '#ffeeba' };
            case 'in-progress': return { bg: '#d1ecf1', color: '#0c5460', border: '#bee5eb' };
            case 'resolved': return { bg: '#d4edda', color: '#155724', border: '#c3e6cb' };
            case 'rejected': return { bg: '#f8d7da', color: '#721c24', border: '#f5c6cb' };
            default: return { bg: '#e2e3e5', color: '#383d41', border: '#d6d8db' };
        }
    };

    const getPriorityIcon = (priority) => {
        switch(priority) {
            case 'low': return '🟢';
            case 'medium': return '🟡';
            case 'high': return '🟠';
            case 'urgent': return '🔴';
            default: return '⚪';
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

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    };

    const filteredComplaints = complaints.filter(complaint => {
        if (filter === 'all') return true;
        return complaint.status === filter;
    });

    const getStatusCounts = () => {
        return {
            all: complaints.length,
            pending: complaints.filter(c => c.status === 'pending').length,
            'in-progress': complaints.filter(c => c.status === 'in-progress').length,
            resolved: complaints.filter(c => c.status === 'resolved').length,
            rejected: complaints.filter(c => c.status === 'rejected').length
        };
    };

    const counts = getStatusCounts();

    if (complaints.length === 0) {
        return (
            <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>📭</div>
                <h3 style={styles.emptyTitle}>No Complaints Found</h3>
                <p style={styles.emptyText}>
                    You haven't submitted any complaints yet.<br />
                    Click the "New Complaint" button to get started.
                </p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            {/* Filter Tabs */}
            <div style={styles.filterTabs}>
                <button
                    onClick={() => setFilter('all')}
                    style={{
                        ...styles.filterTab,
                        ...(filter === 'all' && styles.filterTabActive)
                    }}
                >
                    All <span style={styles.filterCount}>{counts.all}</span>
                </button>
                <button
                    onClick={() => setFilter('pending')}
                    style={{
                        ...styles.filterTab,
                        ...(filter === 'pending' && styles.filterTabActive)
                    }}
                >
                    Pending <span style={styles.filterCount}>{counts.pending}</span>
                </button>
                <button
                    onClick={() => setFilter('in-progress')}
                    style={{
                        ...styles.filterTab,
                        ...(filter === 'in-progress' && styles.filterTabActive)
                    }}
                >
                    In Progress <span style={styles.filterCount}>{counts['in-progress']}</span>
                </button>
                <button
                    onClick={() => setFilter('resolved')}
                    style={{
                        ...styles.filterTab,
                        ...(filter === 'resolved' && styles.filterTabActive)
                    }}
                >
                    Resolved <span style={styles.filterCount}>{counts.resolved}</span>
                </button>
            </div>

            {/* Complaints List */}
            <div style={styles.list}>
                {filteredComplaints.map((complaint) => {
                    const statusStyle = getStatusColor(complaint.status);
                    const isExpanded = expandedId === complaint._id;

                    return (
                        <div
                            key={complaint._id}
                            style={{
                                ...styles.card,
                                ...(isExpanded && styles.cardExpanded)
                            }}
                            onClick={() => setExpandedId(isExpanded ? null : complaint._id)}
                        >
                            {/* Card Header */}
                            <div style={styles.cardHeader}>
                                <div style={styles.cardLeft}>
                                    <span style={styles.categoryIcon}>
                                        {getCategoryIcon(complaint.category)}
                                    </span>
                                    <div style={styles.cardInfo}>
                                        <div style={styles.cardTitleRow}>
                                            <h4 style={styles.cardTitle}>{complaint.title}</h4>
                                            <span style={styles.priorityIcon}>
                                                {getPriorityIcon(complaint.priority)}
                                            </span>
                                        </div>
                                        <div style={styles.cardMeta}>
                                            <span style={styles.complaintId}>
                                                #{complaint._id.slice(-6)}
                                            </span>
                                            <span style={styles.dot}>•</span>
                                            <span style={styles.date}>
                                                {formatDate(complaint.createdAt)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div style={styles.cardRight}>
                                    <span style={{
                                        ...styles.status,
                                        backgroundColor: statusStyle.bg,
                                        color: statusStyle.color,
                                        borderColor: statusStyle.border
                                    }}>
                                        {complaint.status}
                                    </span>
                                    {isExpanded ? <FiChevronDown /> : <FiChevronRight />}
                                </div>
                            </div>

                            {/* Expanded Details */}
                            {isExpanded && (
                                <div style={styles.cardDetails}>
                                    <div style={styles.detailGrid}>
                                        <div style={styles.detailItem}>
                                            <span style={styles.detailLabel}>Category</span>
                                            <span style={styles.detailValue}>
                                                {getCategoryIcon(complaint.category)} {complaint.category}
                                            </span>
                                        </div>
                                        <div style={styles.detailItem}>
                                            <span style={styles.detailLabel}>Priority</span>
                                            <span style={styles.detailValue}>
                                                {complaint.priority}
                                            </span>
                                        </div>
                                        <div style={styles.detailItem}>
                                            <span style={styles.detailLabel}>Submitted</span>
                                            <span style={styles.detailValue}>
                                                {new Date(complaint.createdAt).toLocaleString()}
                                            </span>
                                        </div>
                                    </div>

                                    <div style={styles.descriptionSection}>
                                        <div style={styles.descriptionLabel}>Description</div>
                                        <p style={styles.description}>
                                            {complaint.description}
                                        </p>
                                    </div>

                                    {complaint.remarks && (
                                        <div style={styles.remarksSection}>
                                            <div style={styles.remarksLabel}>Admin Remarks</div>
                                            <p style={styles.remarks}>
                                                "{complaint.remarks}"
                                            </p>
                                        </div>
                                    )}

                                    {complaint.assignedTo && (
                                        <div style={styles.assignedSection}>
                                            <span>👤</span>
                                            <span>
                                                Assigned to: <strong>{complaint.assignedTo}</strong>
                                            </span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Summary Footer */}
            {filteredComplaints.length > 0 && (
                <div style={styles.footer}>
                    Showing {filteredComplaints.length} of {complaints.length} complaints
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        width: '100%'
    },
    filterTabs: {
        display: 'flex',
        gap: '8px',
        marginBottom: '20px',
        flexWrap: 'wrap',
        padding: '5px',
        background: '#f8f9fa',
        borderRadius: '10px'
    },
    filterTab: {
        padding: '8px 16px',
        border: 'none',
        borderRadius: '8px',
        background: 'transparent',
        color: '#6c757d',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        transition: 'all 0.2s'
    },
    filterTabActive: {
        background: 'white',
        color: '#667eea',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    filterCount: {
        background: 'rgba(0,0,0,0.05)',
        padding: '2px 6px',
        borderRadius: '12px',
        fontSize: '12px'
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    card: {
        background: 'white',
        borderRadius: '12px',
        padding: '16px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        border: '1px solid #e0e0e0'
    },
    cardExpanded: {
        boxShadow: '0 8px 20px rgba(0,0,0,0.1)'
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    cardLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        flex: 1
    },
    categoryIcon: {
        fontSize: '24px',
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8f9fa',
        borderRadius: '10px'
    },
    cardInfo: {
        flex: 1
    },
    cardTitleRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '4px'
    },
    cardTitle: {
        margin: 0,
        fontSize: '16px',
        fontWeight: '600',
        color: '#333'
    },
    priorityIcon: {
        fontSize: '14px'
    },
    cardMeta: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px',
        color: '#999'
    },
    complaintId: {
        fontFamily: 'monospace'
    },
    dot: {
        color: '#ccc'
    },
    date: {
        color: '#999'
    },
    cardRight: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
    },
    status: {
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'capitalize',
        border: '1px solid'
    },
    cardDetails: {
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px dashed #e0e0e0',
        animation: 'fadeIn 0.3s ease'
    },
    detailGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '12px',
        marginBottom: '16px'
    },
    detailItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
    },
    detailLabel: {
        fontSize: '12px',
        color: '#999',
        textTransform: 'uppercase'
    },
    detailValue: {
        fontSize: '14px',
        color: '#333',
        fontWeight: '500',
        textTransform: 'capitalize'
    },
    descriptionSection: {
        marginBottom: '16px'
    },
    descriptionLabel: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#333',
        marginBottom: '8px'
    },
    description: {
        margin: 0,
        fontSize: '14px',
        color: '#666',
        lineHeight: '1.6',
        background: '#f8f9fa',
        padding: '12px',
        borderRadius: '8px'
    },
    remarksSection: {
        marginBottom: '16px',
        background: '#fff3cd',
        padding: '12px',
        borderRadius: '8px',
        border: '1px solid #ffeeba'
    },
    remarksLabel: {
        fontSize: '12px',
        fontWeight: '600',
        color: '#856404',
        marginBottom: '4px',
        textTransform: 'uppercase'
    },
    remarks: {
        margin: 0,
        fontSize: '14px',
        color: '#856404',
        fontStyle: 'italic'
    },
    assignedSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 12px',
        background: '#e7f3ff',
        borderRadius: '8px',
        border: '1px solid #b8daff',
        fontSize: '14px',
        color: '#004085'
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px 20px',
        background: 'white',
        borderRadius: '12px'
    },
    emptyIcon: {
        fontSize: '48px',
        marginBottom: '20px'
    },
    emptyTitle: {
        color: '#333',
        fontSize: '20px',
        marginBottom: '10px',
        fontWeight: '600'
    },
    emptyText: {
        color: '#999',
        fontSize: '14px',
        lineHeight: '1.6'
    },
    footer: {
        marginTop: '20px',
        padding: '12px',
        textAlign: 'center',
        background: '#f8f9fa',
        borderRadius: '8px',
        fontSize: '13px',
        color: '#666'
    }
};

export default ComplaintList;