import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Calendar } from 'lucide-react';
import AdminUserManagement from '../components/AdminUserManagement';
import AdminEventManagement from '../components/AdminEventManagement';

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

            <div className="tab-navigation">
                {['overview', 'users', 'events'].map(tab => (
                    <button
                        key={tab}
                        className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'overview' && (
                <div className="admin-content">
                    <div className="stats-grid">
                        <div className="glass-card stat-card neon-border">
                            <Users className="stat-icon" color="var(--primary)" size={40} style={{ marginBottom: '1.5rem' }} />
                            <div className="stat-value">{stats?.alumni || '0'}</div>
                            <div className="stat-label">Total Alumni</div>
                        </div>
                        <div className="glass-card stat-card neon-border">
                            <Calendar className="stat-icon" color="#10b981" size={40} style={{ marginBottom: '1.5rem' }} />
                            <div className="stat-value">{stats?.events || '0'}</div>
                            <div className="stat-label">Events Hosted</div>
                        </div>
                    </div>

                    <div className="dashboard-sections mt-10">
                        <div className="glass-card announce-form text-left" style={{ width: '100%' }}>
                            <h3>Create Global Announcement</h3>
                            <form onSubmit={handleCreateAnnouncement} className="mt-6">
                                <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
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
                                        style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--glass-border)', color: 'white', padding: '1rem', borderRadius: '12px' }}
                                    />
                                </div>
                                <button type="submit" className="btn-primary" style={{ padding: '0.8rem 2.5rem' }}>Broadcast Announcement</button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'users' && <div className="admin-content"><AdminUserManagement /></div>}

            {activeTab === 'events' && <div className="admin-content"><AdminEventManagement /></div>}

        </div>
    );
};

export default AdminDashboard;
