import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiBell, FiUser, FiSettings, FiLogOut, FiHome, FiList, FiPlusCircle } from 'react-icons/fi';

function Navbar({ user, onLogout }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const navigation = [
        { name: 'Dashboard', path: '/dashboard', icon: <FiHome /> },
        { name: 'My Complaints', path: '/complaints', icon: <FiList /> },
        { name: 'New Complaint', path: '/new-complaint', icon: <FiPlusCircle /> },
    ];

    const isActive = (path) => {
        return location.pathname === path;
    };

    const handleNavigation = (path) => {
        navigate(path);
        setIsOpen(false);
        setIsProfileOpen(false);
    };

    return (
        <nav style={styles.navbar}>
            <div style={styles.navContainer}>
                {/* Logo */}
                <div style={styles.logoSection}>
                    <Link to="/dashboard" style={styles.logo}>
                        <span style={styles.logoIcon}>🏢</span>
                        <span style={styles.logoText} className="gradient-text">HostelOps</span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <div style={styles.navLinks}>
                    {navigation.map((item) => (
                        <button
                            key={item.path}
                            onClick={() => handleNavigation(item.path)}
                            style={{
                                ...styles.navLink,
                                ...(isActive(item.path) && styles.navLinkActive)
                            }}
                        >
                            <span style={styles.navIcon}>{item.icon}</span>
                            <span>{item.name}</span>
                        </button>
                    ))}
                </div>

                {/* User Menu */}
                <div style={styles.userSection}>
                    <button style={styles.notificationBtn}>
                        <FiBell />
                        <span style={styles.notificationBadge}>3</span>
                    </button>

                    <div style={styles.userMenu}>
                        <button 
                            style={styles.userBtn}
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                        >
                            <div style={styles.userAvatar}>
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                            <div style={styles.userInfo}>
                                <span style={styles.userName}>{user?.name}</span>
                                <span style={styles.userRole}>{user?.role}</span>
                            </div>
                        </button>

                        {isProfileOpen && (
                            <div style={styles.dropdown}>
                                <div style={styles.dropdownHeader}>
                                    <div style={styles.dropdownAvatar}>
                                        {user?.name?.charAt(0) || 'U'}
                                    </div>
                                    <div style={styles.dropdownUserInfo}>
                                        <div style={styles.dropdownName}>{user?.name}</div>
                                        <div style={styles.dropdownEmail}>{user?.email}</div>
                                    </div>
                                </div>
                                <div style={styles.dropdownDivider}></div>
                                <button 
                                    style={styles.dropdownItem}
                                    onClick={() => handleNavigation('/profile')}
                                >
                                    <FiUser /> Profile
                                </button>
                                <button 
                                    style={styles.dropdownItem}
                                    onClick={() => handleNavigation('/settings')}
                                >
                                    <FiSettings /> Settings
                                </button>
                                <div style={styles.dropdownDivider}></div>
                                <button 
                                    style={{...styles.dropdownItem, ...styles.logoutItem}}
                                    onClick={onLogout}
                                >
                                    <FiLogOut /> Logout
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        style={styles.mobileMenuBtn}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={styles.mobileMenu}>
                    {navigation.map((item) => (
                        <button
                            key={item.path}
                            onClick={() => handleNavigation(item.path)}
                            style={{
                                ...styles.mobileNavItem,
                                ...(isActive(item.path) && styles.mobileNavItemActive)
                            }}
                        >
                            <span style={styles.mobileNavIcon}>{item.icon}</span>
                            <span>{item.name}</span>
                        </button>
                    ))}
                    <div style={styles.mobileDivider}></div>
                    <button 
                        style={styles.mobileNavItem}
                        onClick={() => handleNavigation('/profile')}
                    >
                        <FiUser /> Profile
                    </button>
                    <button 
                        style={styles.mobileNavItem}
                        onClick={() => handleNavigation('/settings')}
                    >
                        <FiSettings /> Settings
                    </button>
                    <button 
                        style={{...styles.mobileNavItem, ...styles.mobileLogout}}
                        onClick={onLogout}
                    >
                        <FiLogOut /> Logout
                    </button>
                </div>
            )}
        </nav>
    );
}

const styles = {
    navbar: {
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
    },
    navContainer: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 24px',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    logoSection: {
        display: 'flex',
        alignItems: 'center'
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        textDecoration: 'none',
        fontSize: '20px',
        fontWeight: '700'
    },
    logoIcon: {
        fontSize: '24px'
    },
    logoText: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
    },
    navLinks: {
        display: 'flex',
        gap: '8px',
        flex: 1,
        justifyContent: 'center'
    },
    navLink: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 16px',
        border: 'none',
        background: 'none',
        borderRadius: '40px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#64748b',
        cursor: 'pointer',
        transition: 'all 0.2s'
    },
    navLinkActive: {
        background: '#f1f5f9',
        color: '#667eea'
    },
    navIcon: {
        fontSize: '18px',
        display: 'flex',
        alignItems: 'center'
    },
    userSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
    },
    notificationBtn: {
        position: 'relative',
        background: 'none',
        border: 'none',
        fontSize: '20px',
        color: '#64748b',
        cursor: 'pointer',
        padding: '8px',
        borderRadius: '50%',
        transition: 'all 0.2s'
    },
    notificationBadge: {
        position: 'absolute',
        top: '0',
        right: '0',
        background: '#ef4444',
        color: 'white',
        fontSize: '10px',
        padding: '2px 4px',
        borderRadius: '10px',
        minWidth: '16px'
    },
    userMenu: {
        position: 'relative'
    },
    userBtn: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '4px 8px 4px 4px',
        border: '1px solid transparent',
        background: 'none',
        borderRadius: '40px',
        cursor: 'pointer',
        transition: 'all 0.2s'
    },
    userAvatar: {
        width: '40px',
        height: '40px',
        borderRadius: '40px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px',
        fontWeight: '600'
    },
    userInfo: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start'
    },
    userName: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#1e293b'
    },
    userRole: {
        fontSize: '12px',
        color: '#64748b',
        textTransform: 'capitalize'
    },
    dropdown: {
        position: 'absolute',
        top: 'calc(100% + 10px)',
        right: 0,
        width: '280px',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
        border: '1px solid #e2e8f0',
        overflow: 'hidden',
        zIndex: 1001,
        animation: 'scaleIn 0.2s ease'
    },
    dropdownHeader: {
        padding: '20px',
        display: 'flex',
        gap: '12px',
        background: '#f8fafc'
    },
    dropdownAvatar: {
        width: '48px',
        height: '48px',
        borderRadius: '48px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        fontWeight: '600'
    },
    dropdownUserInfo: {
        flex: 1
    },
    dropdownName: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: '4px'
    },
    dropdownEmail: {
        fontSize: '13px',
        color: '#64748b'
    },
    dropdownDivider: {
        height: '1px',
        background: '#e2e8f0'
    },
    dropdownItem: {
        width: '100%',
        padding: '12px 20px',
        border: 'none',
        background: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '14px',
        color: '#1e293b',
        cursor: 'pointer',
        transition: 'all 0.2s',
        textAlign: 'left'
    },
    logoutItem: {
        color: '#ef4444'
    },
    mobileMenuBtn: {
        display: 'none',
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#1e293b'
    },
    mobileMenu: {
        display: 'none',
        padding: '16px',
        borderTop: '1px solid #e2e8f0',
        background: 'white'
    },
    mobileNavItem: {
        width: '100%',
        padding: '12px 16px',
        border: 'none',
        background: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '14px',
        color: '#64748b',
        cursor: 'pointer',
        borderRadius: '8px',
        transition: 'all 0.2s'
    },
    mobileNavItemActive: {
        background: '#f1f5f9',
        color: '#667eea'
    },
    mobileNavIcon: {
        fontSize: '18px',
        display: 'flex',
        alignItems: 'center'
    },
    mobileDivider: {
        height: '1px',
        background: '#e2e8f0',
        margin: '8px 0'
    },
    mobileLogout: {
        color: '#ef4444'
    }
};

// Responsive styles
const mediaStyles = `
    @media (max-width: 768px) {
        .navLinks {
            display: none !important;
        }
        .userInfo {
            display: none !important;
        }
        .mobileMenuBtn {
            display: block !important;
        }
        .mobileMenu {
            display: block !important;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = mediaStyles;
document.head.appendChild(styleSheet);

export default Navbar;