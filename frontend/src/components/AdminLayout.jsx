import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    Briefcase,
    Calendar,
    LogOut,
    ChevronRight,
    Bell,
    Settings,
    Shield
} from 'lucide-react';
import { motion } from 'framer-motion';

const AdminLayout = ({ children }) => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const sidebarItems = [
        { path: '/admin', label: 'Overview', icon: LayoutDashboard },
        { path: '/admin/users', label: 'User Management', icon: Users },
        { path: '/admin/events', label: 'Events Control', icon: Calendar },
    ];

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <div className="admin-layout">
            {/* Admin Sidebar */}
            <motion.aside
                initial={{ x: -250 }}
                animate={{ x: 0 }}
                className="admin-sidebar glass-card"
            >
                <div className="admin-sidebar-header">
                    <Shield color="var(--primary)" size={32} />
                    <div className="admin-sidebar-title">
                        <h2>Admin</h2>
                        <span>Control Center</span>
                    </div>
                </div>

                <div className="sidebar-nav">
                    {sidebarItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                            {isActive(item.path) && <ChevronRight size={16} className="active-arrow" />}
                        </Link>
                    ))}
                </div>

                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="admin-logout-btn">
                        <LogOut size={20} />
                        <span>Terminate Session</span>
                    </button>
                </div>
            </motion.aside>

            {/* Main Content Area */}
            <main className="admin-main">
                <header className="admin-topbar glass-card">
                    <div className="admin-breadcrumb" style={{ padding: '0.5rem 0' }}>
                        <span>Management</span>
                        <ChevronRight size={14} />
                        <span className="current-page">
                            {sidebarItems.find(i => isActive(i.path))?.label || 'Dashboard'}
                        </span>
                    </div>

                    <div className="admin-topbar-actions">
                        <button className="icon-btn" style={{ padding: '0.5rem' }}><Bell size={20} /></button>
                        <div className="admin-user-profile" style={{ paddingLeft: '2rem' }}>
                            <div className="admin-avatar" style={{ borderRadius: '8px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)' }}>
                                {user?.name[0]}
                            </div>
                            <div className="admin-user-info">
                                <span className="admin-name">{user?.name}</span>
                                <span className="admin-role" style={{ fontSize: '0.7rem', opacity: 0.6 }}>System Administrator</span>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="admin-content">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
