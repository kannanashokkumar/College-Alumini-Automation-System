import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle, XCircle, UserCheck } from 'lucide-react';

const AdminUserManagement = () => {
    const [unverifiedUsers, setUnverifiedUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUnverified();
    }, []);

    const fetchUnverified = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/unverified-alumni', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setUnverifiedUsers(res.data.data.users);
        } catch (err) {
            console.error(err);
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
            fetchUnverified();
        } catch (err) {
            alert('Approval failed');
        }
    };

    return (
        <div className="admin-user-mgmt mt-10 text-left">
            <div className="flex items-center gap-2 mb-6">
                <UserCheck size={24} color="var(--primary)" />
                <h2>Pending Alumni Approvals</h2>
            </div>

            <div className="glass-card">
                {loading ? (
                    <p>Loading users...</p>
                ) : unverifiedUsers.length > 0 ? (
                    <div className="table-responsive" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                                    <th style={{ padding: '1rem', textAlign: 'left' }}>Email</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {unverifiedUsers.map(u => (
                                    <tr key={u._id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                        <td style={{ padding: '1rem' }}>{u.name}</td>
                                        <td style={{ padding: '1rem' }}>{u.email}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <button
                                                className="btn-primary"
                                                style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                                                onClick={() => handleApprove(u._id)}
                                            >
                                                Approve
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="py-4 text-center text-muted">No pending approvals found.</p>
                )}
            </div>
        </div>
    );
};

export default AdminUserManagement;
