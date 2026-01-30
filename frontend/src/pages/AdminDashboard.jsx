import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Briefcase, Calendar } from 'lucide-react';
import AdminUserManagement from '../components/AdminUserManagement';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [announcement, setAnnouncement] = useState({ title: '', content: '', category: 'General' });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/stats', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setStats(res.data.data.stats);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateAnnouncement = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/admin/announcements', announcement, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            alert('Announcement posted!');
            setAnnouncement({ title: '', content: '', category: 'General' });
        } catch (err) {
            alert('Failed to post announcement');
        }
    };

    if (loading) return <div>Loading statistics...</div>;

    return (
        <div className="admin-dashboard">
            <div className="page-header">
                <h1>Admin Command Center</h1>
                <p>System monitoring and management console</p>
            </div>

            <div className="tab-navigation flex gap-6 mb-10 border-b border-glass-border">
                {['overview', 'users', 'jobs', 'mentorship'].map(tab => (
                    <button
                        key={tab}
                        className={`tab-btn pb-4 ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                        style={{ background: 'none', border: 'none', color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', textTransform: 'capitalize', fontWeight: '600' }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'overview' && (
                <>
                    <div className="stats-grid">
                        <div className="glass-card stat-card">
                            <Users className="stat-icon" color="var(--primary)" />
                            <div className="stat-value">{stats?.alumni}</div>
                            <div className="stat-label">Total Alumni</div>
                        </div>
                        <div className="glass-card stat-card">
                            <Users className="stat-icon" color="var(--secondary)" />
                            <div className="stat-value">{stats?.students}</div>
                            <div className="stat-label">Total Students</div>
                        </div>
                        <div className="glass-card stat-card">
                            <Briefcase className="stat-icon" color="var(--accent)" />
                            <div className="stat-value">{stats?.jobs}</div>
                            <div className="stat-label">Job Postings</div>
                        </div>
                        <div className="glass-card stat-card">
                            <Calendar className="stat-icon" color="#10b981" />
                            <div className="stat-value">{stats?.events}</div>
                            <div className="stat-label">Events Hosted</div>
                        </div>
                    </div>

                    <div className="dashboard-sections mt-10">
                        <div className="glass-card announce-form text-left" style={{ maxWidth: '100%' }}>
                            <h3>Create Global Announcement</h3>
                            <form onSubmit={handleCreateAnnouncement} className="mt-6">
                                <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div className="form-group">
                                        <label>Title</label>
                                        <input
                                            type="text"
                                            value={announcement.title}
                                            onChange={(e) => setAnnouncement({ ...announcement, title: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Category</label>
                                        <select
                                            value={announcement.category}
                                            onChange={(e) => setAnnouncement({ ...announcement, category: e.target.value })}
                                        >
                                            <option value="General">General</option>
                                            <option value="News">News</option>
                                            <option value="Success Story">Success Story</option>
                                            <option value="College Update">College Update</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Content</label>
                                    <textarea
                                        rows="4"
                                        value={announcement.content}
                                        onChange={(e) => setAnnouncement({ ...announcement, content: e.target.value })}
                                        required
                                        style={{ width: '100%', background: 'rgba(15,23,42,0.5)', border: '1px solid var(--glass-border)', color: 'white', padding: '1rem', borderRadius: '10px' }}
                                    />
                                </div>
                                <button type="submit" className="btn-primary" style={{ padding: '0.8rem 2.5rem' }}>Broadcast Announcement</button>
                            </form>
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'users' && <AdminUserManagement />}

            {activeTab === 'jobs' && (
                <div className="glass-card">
                    <h3>Pending Job Approvals</h3>
                    <p className="text-muted mt-2">Manage and verify job postings to ensure quality.</p>
                    {/* Job approval list would go here */}
                    <div className="mt-6">No pending jobs for review.</div>
                </div>
            )}

            {activeTab === 'mentorship' && (
                <div className="glass-card">
                    <h3>Mentorship Monitoring</h3>
                    <p className="text-muted mt-2">View active mentor-student pairs and resolve disputes.</p>
                    {/* Mentorship request monitoring logic */}
                    <div className="mt-6">Tracking active community connections...</div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
