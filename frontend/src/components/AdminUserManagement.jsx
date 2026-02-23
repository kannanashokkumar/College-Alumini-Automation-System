import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserCheck } from 'lucide-react';

const AdminUserManagement = () => {
    const [alumni, setAlumni] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchAllAlumni();
    }, []);

    const fetchAllAlumni = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await axios.get('http://localhost:5000/api/admin/all-alumni', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            if (res.data.status === 'success') {
                setAlumni(res.data.data.alumni);
            } else {
                setError(res.data.message || 'Failed to fetch alumni');
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || err.message || 'Connection error');
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (id) => {
        try {
            await axios.patch(`http://localhost:5000/api/admin/approve-alumni/${id}`, {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            alert('Alumni approved!');
            fetchAllAlumni();
        } catch (err) {
            alert('Approval failed');
        }
    };

    return (
        <div className="admin-user-mgmt mt-10 text-left">
            <div className="flex items-center gap-2 mb-6">
                <UserCheck size={24} color="var(--primary)" />
                <h2>Alumni User Registry</h2>
            </div>

            <div className="glass-card p-10 neon-border">
                {error && (
                    <div className="error-box p-4" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', marginBottom: '1.5rem' }}>
                        {error}
                        <button onClick={fetchAllAlumni} style={{ marginLeft: '1rem', textDecoration: 'underline', cursor: 'pointer', background: 'none', border: 'none', color: 'inherit' }}>Retry</button>
                    </div>
                )}
                {loading ? (
                    <p className="text-muted">Initializing secure data stream...</p>
                ) : alumni.length > 0 ? (
                    <div className="table-responsive">
                        <table className="vanguard-table">
                            <thead>
                                <tr>
                                    <th>Identified Name</th>
                                    <th>Digital Mail</th>
                                    <th>Verification</th>
                                    <th style={{ textAlign: 'right' }}>Protocols</th>
                                </tr>
                            </thead>
                            <tbody>
                                {alumni.map(u => (
                                    <tr key={u._id}>
                                        <td style={{ fontWeight: 600 }}>{u.name}</td>
                                        <td className="text-muted">{u.email}</td>
                                        <td>
                                            <span className={`badge ${u.isVerified ? 'badge-success' : 'badge-warning'}`}>
                                                {u.isVerified ? 'Authorized' : 'Pending Review'}
                                            </span>
                                        </td>
                                        <td style={{ textAlign: 'right' }}>
                                            {!u.isVerified && (
                                                <button
                                                    className="btn-primary"
                                                    style={{ padding: '0.4rem 1.2rem', fontSize: '0.75rem', borderRadius: '8px' }}
                                                    onClick={() => handleApprove(u._id)}
                                                >
                                                    Authorize
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="py-4 text-center text-muted">No alumni found in registry.</p>
                )}
            </div>
        </div>
    );
};

export default AdminUserManagement;
