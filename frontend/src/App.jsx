import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import React from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import AlumniSearch from './pages/AlumniSearch';
import JobPortal from './pages/JobPortal';
import Events from './pages/Events';
import AdminDashboard from './pages/AdminDashboard';
import Messaging from './pages/Messaging';
import Profile from './pages/Profile';
import NewsPage from './pages/NewsPage';
import Navbar from './components/Navbar';
import { AuthProvider } from './context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="app-container">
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

                    <Navbar />
                    <AnimatePresence mode="wait">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/alumni" element={<AlumniSearch />} />
                            <Route path="/jobs" element={<JobPortal />} />
                            <Route path="/events" element={<Events />} />
                            <Route path="/admin" element={<AdminDashboard />} />
                            <Route path="/messages" element={<Messaging />} />
                            <Route path="/profile" element={<Profile />} />
                            <Route path="/news" element={<NewsPage />} />
                        </Routes>
                    </AnimatePresence>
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
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="glass-card mb-10"
                style={{ padding: '0.5rem 2rem', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)', background: 'transparent' }}
            >
                <span style={{ fontSize: '0.75rem', fontWeight: '400', color: '#cbd5e1', textTransform: 'uppercase', letterSpacing: '0.3em' }}>
                    System Online. Professional Network Initialized.
                </span>
            </motion.div>

            <motion.h1
                initial={{ letterSpacing: '0em', opacity: 0 }}
                animate={{ letterSpacing: '-0.02em', opacity: 1 }}
                transition={{ delay: 0.7, duration: 1.2 }}
                style={{ fontSize: '6rem', marginBottom: '2rem', fontWeight: 200, color: 'white', textTransform: 'uppercase' }}
            >
                The <span style={{ fontWeight: 800 }}>Vanguard</span> <br />
                <span style={{ opacity: 0.5 }}>Network</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.9, duration: 1 }}
                style={{ fontSize: '1.1rem', color: 'white', marginBottom: '4rem', maxWidth: '600px', lineHeight: '2', fontWeight: 300, letterSpacing: '0.05em' }}
            >
                A high-fidelity bridge between academic excellence and global leadership.
                Connect with the pioneers who define the future.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="hero-actions flex flex-wrap justify-center gap-8"
            >
                <motion.button
                    whileHover={{ scale: 1.05, background: '#ffffff', color: '#000000' }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary"
                    style={{ padding: '1.2rem 4rem', fontSize: '1rem', borderRadius: '4px', background: 'transparent', border: '1px solid white', color: 'white', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                    onClick={() => navigate('/login')}
                >
                    Enter System
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary"
                    style={{ padding: '1.2rem 4rem', fontSize: '1rem', borderRadius: '4px', background: 'transparent', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                    onClick={() => navigate('/alumni')}
                >
                    Global Nodes
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.1)', color: 'white' }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-secondary"
                    style={{ padding: '1.2rem 4rem', fontSize: '1rem', borderRadius: '4px', background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', border: '1px solid var(--glass-border)', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                    onClick={() => {
                        const key = prompt('Enter Admin Secret Key:');
                        if (key === 'admin123') {
                            navigate('/login');
                        } else {
                            alert('Unauthorized access attempt.');
                        }
                    }}
                >
                    Admin Access
                </motion.button>
            </motion.div>
        </motion.div>
    );
};

export default App;
