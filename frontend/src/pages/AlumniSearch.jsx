import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, MapPin, GraduationCap, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useNavigate, Link } from 'react-router-dom';

const AlumniSearch = () => {
    const [alumni, setAlumni] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        department: '',
        graduationYear: ''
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

    const handleConnect = (alumniId) => {
        navigate('/messages', { state: { connectWith: alumniId } });
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="alumni-search-container"
            style={{ paddingTop: '2rem' }}
        >
            <div className="page-header text-center mb-12">
                <motion.h1 initial={{ y: -20 }} animate={{ y: 0 }} style={{ fontSize: '3.5rem', fontWeight: 800 }}>Connect with Pioneers</motion.h1>
                <p className="text-muted" style={{ fontSize: '1.1rem' }}>Discover alumni who are shaping the world</p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card filters-section p-8 mb-16"
                style={{ maxWidth: '1000px', margin: '0 auto 4rem auto' }}
            >
                <div className="filter-group">
                    <label className="text-xs text-muted mb-2 block uppercase tracking-widest">Department</label>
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
                    <label className="text-xs text-muted mb-2 block uppercase tracking-widest">Graduation Year</label>
                    <input
                        type="number"
                        placeholder="e.g. 2024"
                        value={filters.graduationYear}
                        onChange={(e) => setFilters({ ...filters, graduationYear: e.target.value })}
                        className="glass-input"
                    />
                </div>
            </motion.div>

            <div className="alumni-grid">
                <AnimatePresence>
                    {loading ? (
                        <div className="no-data">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            >
                                <Filter size={32} />
                            </motion.div>
                            <p className="mt-4">Scanning pioneer network...</p>
                        </div>
                    ) : alumni.length > 0 ? (
                        alumni.map((item, idx) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.05 }}
                                key={item._id}
                                className="glass-card alumni-card neon-border"
                            >
                                <div className="alumni-card-header flex items-center gap-5">
                                    <div className="avatar-large" style={{ borderRadius: '14px', flexShrink: 0 }}>
                                        {item.user.name[0]}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 style={{ fontSize: '1.25rem' }}>{item.user.name}</h3>
                                            {item.user.isVerified && <ShieldCheck size={16} color="#4ade80" title="Verified Alumni" />}
                                        </div>
                                        <div className="flex flex-col gap-0.5">
                                            <p className="text-muted text-xs font-medium">Verified Pioneer</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="alumni-details mt-2 space-y-4" style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                                    <div className="flex items-center gap-3 text-sm text-muted">
                                        <GraduationCap size={18} className="text-primary" />
                                        <span>{item.department} • <span className="text-white">Class of {item.graduationYear}</span></span>
                                    </div>
                                </div>

                                <div className="mt-10 flex gap-3">
                                    <button
                                        className="btn-primary flex-1 flex items-center justify-center gap-2"
                                        style={{ background: '#ffffff', color: '#000000', borderRadius: '8px' }}
                                        onClick={() => handleConnect(item.user._id)}
                                    >
                                        Message <Mail size={16} />
                                    </button>

                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="no-data">
                            <h3>No Pioneers Found</h3>
                            <p className="text-muted">The digital archive is currently empty or filters returned no matches.</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>

        </motion.div>
    );
};

export default AlumniSearch;
