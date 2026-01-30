import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Briefcase, GraduationCap, Save, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Profile = () => {
    const { user, setUser } = useAuth();
    const [loading, setLoading] = useState(true);
    const [profileData, setProfileData] = useState(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const endpoint = user.role === 'Alumni' ? '/api/alumni' : '/api/students';
            const res = await axios.get(`http://localhost:5000${endpoint}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            // Extract specific profile for current user
            const data = user.role === 'Alumni'
                ? res.data.data.alumni.find(a => a.user._id === user._id)
                : res.data.data.details;

            setProfileData(data || {});
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.patch('http://localhost:5000/api/users/updateMe', { name: user.name }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            localStorage.setItem('user', JSON.stringify(res.data.data.user));
            setUser(res.data.data.user);
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            alert('Update failed');
        }
    };

    const handleUpdateDetails = async (e) => {
        e.preventDefault();
        try {
            const endpoint = user.role === 'Alumni' ? '/api/alumni/updateProfile' : '/api/students/updateProfile';
            await axios.patch(`http://localhost:5000${endpoint}`, profileData, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            alert('Update failed');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="profile-page"
        >
            <div className="page-header">
                <h1>My Profile</h1>
                <p>Manage your account and professional details</p>
            </div>

            <div className="profile-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginTop: '3rem' }}>
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="glass-card profile-sidebar-card"
                >
                    <div className="profile-avatar-section">
                        <div className="avatar-placeholder" style={{ width: '100px', height: '100px', fontSize: '2.5rem', margin: '0 auto 1.5rem' }}>
                            {user.name[0]}
                        </div>
                        <h3>{user.name}</h3>
                        <div className="flex items-center justify-center gap-1 mt-2">
                            <span className="role-badge" style={{ background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary)', padding: '0.2rem 0.8rem', borderRadius: '15px', fontWeight: 'bold', fontSize: '0.8rem' }}>
                                {user.role}
                            </span>
                            {user.role === 'Alumni' && user.isVerified && (
                                <ShieldCheck size={16} color="#10b981" />
                            )}
                        </div>
                    </div>

                    <form onSubmit={handleUpdateUser} style={{ marginTop: '2rem', textAlign: 'left' }}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                value={user.name}
                                onChange={(e) => setUser({ ...user, name: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                            <Save size={18} /> Update Name
                        </button>
                    </form>
                </motion.div>

                <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="glass-card details-card text-left"
                >
                    <div className="card-header flex items-center gap-2 mb-6" style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                        <Briefcase size={24} color="var(--primary)" />
                        <h2 style={{ fontSize: '1.2rem' }}>{user.role === 'Alumni' ? 'Professional Details' : 'Academic Details'}</h2>
                    </div>

                    <form onSubmit={handleUpdateDetails}>
                        <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div className="form-group">
                                <label>Department</label>
                                <input
                                    type="text"
                                    value={profileData?.department || ''}
                                    onChange={(e) => setProfileData({ ...profileData, department: e.target.value })}
                                    placeholder="e.g. Computer Science"
                                />
                            </div>
                            <div className="form-group">
                                <label>Graduation Year</label>
                                <input
                                    type="number"
                                    value={profileData?.graduationYear || ''}
                                    onChange={(e) => setProfileData({ ...profileData, graduationYear: e.target.value })}
                                    placeholder="2023"
                                />
                            </div>
                            {user.role === 'Alumni' && (
                                <>
                                    <div className="form-group">
                                        <label>Company</label>
                                        <input
                                            type="text"
                                            value={profileData?.company || ''}
                                            onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                                            placeholder="Tech Solutions Inc"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Job Role</label>
                                        <input
                                            type="text"
                                            value={profileData?.role || ''}
                                            onChange={(e) => setProfileData({ ...profileData, role: e.target.value })}
                                            placeholder="Senior Engineer"
                                        />
                                    </div>
                                </>
                            )}
                        </div>

                        {success && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{ color: '#10b981', marginBottom: '1rem', fontWeight: '600' }}
                            >
                                Profile updated successfully!
                            </motion.p>
                        )}

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="btn-primary flex items-center gap-2"
                            style={{ marginTop: '1rem' }}
                        >
                            <Save size={18} /> Save All Changes
                        </motion.button>
                    </form>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Profile;
