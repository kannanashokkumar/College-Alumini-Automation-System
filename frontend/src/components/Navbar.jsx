import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, Users, Briefcase, Calendar, MessageSquare, LogIn, LayoutDashboard, User as UserIcon, Newspaper, Bell, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [notifications, setNotifications] = React.useState([]);
    const [showNotif, setShowNotif] = React.useState(false);
    const location = useLocation();

    React.useEffect(() => {
        if (user) fetchNotifications();
    }, [user]);

    const fetchNotifications = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/notifications', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setNotifications(res.data.data.notifications);
        } catch (err) { console.error(err); }
    };

    const markRead = async () => {
        try {
            await axios.patch('http://localhost:5000/api/notifications/mark-read', {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            fetchNotifications();
        } catch (err) { console.error(err); }
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    const navItems = [
        { path: '/', label: 'Home', icon: Home },
        { path: '/news', label: 'News', icon: Newspaper },
        { path: '/alumni', label: 'Alumni', icon: Users },
        { path: '/jobs', label: 'Jobs', icon: Briefcase },
        { path: '/events', label: 'Events', icon: Calendar },
    ];

    if (user) {
        navItems.push({ path: '/messages', label: 'Messages', icon: MessageSquare });
        if (user.role === 'Admin') {
            navItems.push({ path: '/admin', label: 'Dashboard', icon: LayoutDashboard });
        }
    }

    const isActive = (path) => location.pathname === path;

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="navbar glass-card"
        >
            <Link to="/" className="nav-logo" style={{ fontSize: '1.5rem', fontWeight: 800, textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    AlumniLink
                </span>
            </Link>

            <div className="nav-links">
                {navItems.map((item) => (
                    <Link key={item.path} to={item.path} className={`nav-item ${isActive(item.path) ? 'active' : ''}`} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <item.icon size={18} />
                        <span className="nav-label">{item.label}</span>
                        {isActive(item.path) && (
                            <motion.div
                                layoutId="activeNav"
                                className="nav-active-indicator"
                                style={{
                                    position: 'absolute',
                                    bottom: '-1.5rem',
                                    left: 0,
                                    right: 0,
                                    height: '3px',
                                    background: 'var(--primary)',
                                    borderRadius: '10px',
                                    boxShadow: '0 0 10px var(--primary)'
                                }}
                            />
                        )}
                    </Link>
                ))}
            </div>

            <div className="auth-nav">
                {user ? (
                    <div className="flex items-center gap-6">
                        <div className="notif-wrapper" style={{ position: 'relative' }}>
                            <button
                                onClick={() => { setShowNotif(!showNotif); if (!showNotif) markRead(); }}
                                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', position: 'relative' }}
                            >
                                <Bell size={20} color={unreadCount > 0 ? 'var(--primary)' : 'currentColor'} />
                                {unreadCount > 0 && <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--primary)', color: 'white', fontSize: '10px', padding: '1px 4px', borderRadius: '50%' }}>{unreadCount}</span>}
                            </button>

                            <AnimatePresence>
                                {showNotif && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="glass-card notif-drawer"
                                        style={{ position: 'absolute', top: '40px', right: '0', width: '300px', zIndex: 100, padding: '1.5rem', maxHeight: '400px', overflowY: 'auto' }}
                                    >
                                        <div className="flex justify-between items-center mb-4">
                                            <h4 style={{ margin: 0 }}>Notifications</h4>
                                            <button onClick={() => setShowNotif(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)' }}><X size={16} /></button>
                                        </div>
                                        <div className="notif-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {notifications.length > 0 ? notifications.map(n => (
                                                <div key={n._id} className="notif-item" style={{ fontSize: '0.85rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.8rem' }}>
                                                    <div style={{ fontWeight: '600', color: n.read ? 'var(--text-muted)' : 'white' }}>{n.title}</div>
                                                    <div className="text-muted" style={{ fontSize: '0.75rem', marginTop: '2px' }}>{n.message}</div>
                                                </div>
                                            )) : <div className="text-muted text-center py-4">No notifications</div>}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Link to="/profile" className="flex items-center gap-2 nav-item" style={{ color: isActive('/profile') ? 'white' : 'var(--text-muted)' }}>
                            <div className="avatar-small">{user.name[0]}</div>
                            <span className="hide-mobile">{user.name}</span>
                        </Link>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={logout}
                            className="btn-secondary"
                            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                        >
                            Logout
                        </motion.button>
                    </div>
                ) : (
                    <Link to="/login" className="btn-primary flex items-center gap-2" style={{ textDecoration: 'none' }}>
                        <LogIn size={18} />
                        <span>Login</span>
                    </Link>
                )}
            </div>
        </motion.nav>
    );
};

export default Navbar;
