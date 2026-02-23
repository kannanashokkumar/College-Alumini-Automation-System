import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { ShieldCheck, Lock, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [adminKey, setAdminKey] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { setUser } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await axios.post('http://localhost:5000/api/users/login', {
                email,
                password,
                adminKey
            });

            // Validate if the returned user is actually an admin
            if (res.data.data.user.role !== 'Admin') {
                setError('Access denied. This portal is for administrators only.');
                setLoading(false);
                return;
            }

            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.data.user));
            setUser(res.data.data.user);
            navigate('/admin');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper admin-login-wrapper">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card auth-card admin-card"
            >
                <div className="admin-icon-wrapper">
                    <ShieldCheck size={48} color="var(--primary)" />
                </div>
                <h2>Admin Terminal</h2>
                <p className="auth-subtitle">Authorized personnel only</p>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Admin Email</label>
                        <div className="input-with-icon">
                            <Mail size={18} className="input-icon" />
                            <input
                                type="email"
                                placeholder="administrator@college.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Security Password</label>
                        <div className="input-with-icon">
                            <Lock size={18} className="input-icon" />
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Admin Secret Key</label>
                        <div className="input-with-icon">
                            <ShieldCheck size={18} className="input-icon" />
                            <input
                                type="password"
                                placeholder="X-X-X-X-X"
                                value={adminKey}
                                onChange={(e) => setAdminKey(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="btn-primary auth-btn"
                        disabled={loading}
                    >
                        {loading ? 'Authenticating...' : 'Access Command Center'}
                    </button>
                </form>

                <p className="auth-footer">
                    Standard User? <Link to="/login">User Portal</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
