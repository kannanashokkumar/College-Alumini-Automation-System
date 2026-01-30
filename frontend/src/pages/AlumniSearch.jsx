import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, MapPin, GraduationCap, Briefcase, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useNavigate, Link } from 'react-router-dom';

const AlumniSearch = () => {
    const [alumni, setAlumni] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        department: '',
        graduationYear: '',
        company: '',
        role: ''
    });
    const [selectedAlumni, setSelectedAlumni] = useState(null);
    const [requestMsg, setRequestMsg] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchAlumni();
    }, [filters]);

    const fetchAlumni = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:5000/api/alumni', {
                params: filters,
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setAlumni(res.data.data.alumni);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSendRequest = async () => {
        try {
            await axios.post('http://localhost:5000/api/students/requestMentorship',
                { alumniId: selectedAlumni.user._id, message: requestMsg },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            alert('Request sent successfully!');
            setSelectedAlumni(null);
            setRequestMsg('');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to send request');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="alumni-search"
        >
            <div className="page-header text-center mb-12">
                <motion.h1 initial={{ y: -20 }} animate={{ y: 0 }} style={{ fontSize: '3rem' }}>Connect with Pioneers</motion.h1>
                <p className="text-muted">Discover alumni who are shaping the world</p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card filters-section flex flex-wrap gap-4 items-center justify-center p-6 mb-12"
            >
                <div className="filter-group">
                    <select
                        value={filters.department}
                        onChange={(e) => setFilters({ ...filters, department: e.target.value })}
                        className="glass-input"
                    >
                        <option value="">All Departments</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Electrical">Electrical</option>
                        <option value="Civil">Civil</option>
                    </select>
                </div>
                <div className="filter-group">
                    <input
                        type="number"
                        placeholder="Year"
                        style={{ width: '100px' }}
                        value={filters.graduationYear}
                        onChange={(e) => setFilters({ ...filters, graduationYear: e.target.value })}
                        className="glass-input"
                    />
                </div>
                <div className="filter-group">
                    <input
                        type="text"
                        placeholder="Company"
                        value={filters.company}
                        onChange={(e) => setFilters({ ...filters, company: e.target.value })}
                        className="glass-input"
                    />
                </div>
                <div className="filter-group">
                    <input
                        type="text"
                        placeholder="Role"
                        value={filters.role}
                        onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                        className="glass-input"
                    />
                </div>
            </motion.div>

            <div className="alumni-grid">
                <AnimatePresence>
                    {loading ? (
                        <p>Finding alumni...</p>
                    ) : (
                        alumni.map((item, idx) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                key={item._id}
                                className="glass-card alumni-card text-left"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="avatar-large" style={{ borderRadius: '18px', flexShrink: 0 }}>
                                        {item.user.name[0]}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div className="flex items-center gap-2">
                                            <h3 style={{ fontSize: '1.2rem' }}>{item.user.name}</h3>
                                            {item.user.isApproved && <ShieldCheck size={16} color="#10b981" title="Verified Alumni" />}
                                        </div>
                                        <p className="text-primary font-semibold text-sm">{item.role}</p>
                                        <p className="text-muted text-xs">@{item.company}</p>
                                    </div>
                                </div>

                                <div className="alumni-details mt-6 space-y-3" style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                                    <div className="flex items-center gap-2 text-sm text-muted">
                                        <GraduationCap size={16} />
                                        <span>{item.department} • Class of {item.graduationYear}</span>
                                    </div>
                                </div>

                                <div className="mt-8 flex gap-2">
                                    <button
                                        className="btn-primary flex-1 flex items-center justify-center gap-2"
                                        onClick={() => setSelectedAlumni(item)}
                                    >
                                        Connect <Mail size={16} />
                                    </button>
                                    <Link to={`/profile/${item.user._id}`} className="btn-secondary" style={{ padding: '0.8rem' }}>
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* Mentorship Request Modal */}
            {selectedAlumni && (
                <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-10" style={{ maxWidth: '500px' }}>
                        <h3>Request Mentorship</h3>
                        <p className="text-muted mt-2">Send a personalized message to {selectedAlumni.user.name}</p>
                        <textarea
                            className="glass-input mt-6 w-full"
                            rows="5"
                            placeholder="Briefly explain why you want to connect..."
                            value={requestMsg}
                            onChange={(e) => setRequestMsg(e.target.value)}
                        />
                        <div className="flex gap-4 mt-8">
                            <button className="btn-primary flex-1" onClick={handleSendRequest}>Send Request</button>
                            <button className="btn-secondary" onClick={() => setSelectedAlumni(null)}>Cancel</button>
                        </div>
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
};

export default AlumniSearch;
