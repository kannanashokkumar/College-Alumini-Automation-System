import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import React from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import AlumniSearch from './pages/AlumniSearch';
import Events from './pages/Events';
import AdminDashboard from './pages/AdminDashboard';
import Messaging from './pages/Messaging';
import Profile from './pages/Profile';
import NewsPage from './pages/NewsPage';
import AdminLogin from './pages/AdminLogin';
import AdminLayout from './components/AdminLayout';
import Navbar from './components/Navbar';
import AdminUserManagement from './components/AdminUserManagement';
import AdminEventManagement from './components/AdminEventManagement';
import { AuthProvider } from './context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="app-root">
                    {/* Futuristic Background Elements */}
                    <div className="wave-layer"></div>

                    {/* Floating Dust Particles */}
                    {[...Array(30)].map((_, i) => (
                        <div
                            key={i}
                            className="particle"
                            style={{
                                width: Math.random() * 2 + 1 + 'px',
                                height: Math.random() * 2 + 1 + 'px',
                                left: Math.random() * 100 + '%',
                                bottom: '-50px',
                                animationDuration: Math.random() * 15 + 15 + 's',
                                animationDelay: Math.random() * 20 + 's',
                                opacity: Math.random() * 0.3 + 0.1
                            }}
                        ></div>
                    ))}

                    <Routes>
                        {/* Admin Routes - No Global Container Constraints */}
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route path="/admin/*" element={
                            <AdminLayout>
                                <Routes>
                                    <Route path="/" element={<AdminDashboard />} />
                                    <Route path="/users" element={<AdminUserManagement />} />
                                    <Route path="/events" element={<AdminEventManagement />} />
                                </Routes>
                            </AdminLayout>
                        } />

                        {/* User Routes - Within Centered Container */}
                        <Route path="/*" element={
                            <div className="app-container">
                                <Navbar />
                                <AnimatePresence mode="wait">
                                    <Routes>
                                        <Route path="/" element={<Home />} />
                                        <Route path="/login" element={<Login />} />
                                        <Route path="/register" element={<Register />} />
                                        <Route path="/alumni" element={<AlumniSearch />} />
                                        <Route path="/events" element={<Events />} />
                                        <Route path="/messages" element={<Messaging />} />
                                        <Route path="/profile" element={<Profile />} />
                                        <Route path="/news" element={<NewsPage />} />
                                    </Routes>
                                </AnimatePresence>
                            </div>
                        } />
                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

const Home = () => {
    const navigate = useNavigate();
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="hero-section text-center"
            style={{ padding: '12rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}
        >
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="glass-card mb-12 neon-border"
                style={{ padding: '0.6rem 2.5rem', borderRadius: '100px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
                <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.4em' }}>
                    Network Protocol: Active
                </span>
            </motion.div>

            <motion.h1
                initial={{ letterSpacing: '0.2em', opacity: 0 }}
                animate={{ letterSpacing: '-0.02em', opacity: 1 }}
                transition={{ delay: 0.7, duration: 1.2 }}
                style={{ fontSize: '7rem', marginBottom: '2.5rem', fontWeight: 200, color: 'white', textTransform: 'uppercase', lineHeight: 1 }}
            >
                Vanguard <br />
                <span style={{ fontWeight: 800 }}>Nexus</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 0.9, duration: 1 }}
                style={{ fontSize: '1.2rem', color: 'white', marginBottom: '5rem', maxWidth: '700px', lineHeight: '2', fontWeight: 300, letterSpacing: '0.05em' }}
            >
                A high-fidelity synaptic link between academic excellence and global leadership.
                Initialize connection with the pioneers who redefine the frontier.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="hero-actions flex flex-wrap justify-center gap-6"
            >
                <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,255,255,0.2)' }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary neon-border"
                    style={{ padding: '1.2rem 4rem', fontSize: '0.9rem', borderRadius: '12px', background: 'white', color: 'black', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.2em' }}
                    onClick={() => navigate('/login')}
                >
                    Initialize
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary neon-border"
                    style={{ padding: '1.2rem 4rem', fontSize: '0.9rem', borderRadius: '12px', background: 'transparent', color: 'white', border: '1px solid rgba(255,255,255,0.2)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.2em' }}
                    onClick={() => navigate('/alumni')}
                >
                    Nodes
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.1)', color: 'white' }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary"
                    style={{ padding: '1.2rem 4rem', fontSize: '1rem', borderRadius: '4px', background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', border: '1px solid var(--glass-border)', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                    onClick={() => navigate('/admin/login')}
                >
                    Admin Access
                </motion.button>
            </motion.div>
        </motion.div>
    );
};

export default App;
