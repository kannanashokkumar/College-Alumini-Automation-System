import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Trash2 } from 'lucide-react';

const AdminEventManagement = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await axios.get('http://localhost:5000/api/events', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            if (res.data.status === 'success') {
                setEvents(res.data.data.events);
            } else {
                setError(res.data.message || 'Failed to fetch events');
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || err.message || 'Connection error');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this event?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/admin/events/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            alert('Event deleted');
            fetchEvents();
        } catch (err) {
            alert('Delete failed');
        }
    };

    return (
        <div className="admin-event-mgmt mt-10 text-left">
            <div className="flex items-center gap-2 mb-6">
                <Calendar size={24} color="#10b981" />
                <h2>Events Control</h2>
            </div>

            <div className="glass-card p-10 neon-border">
                {error && (
                    <div className="error-box p-4" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', marginBottom: '1.5rem' }}>
                        {error}
                        <button onClick={fetchEvents} style={{ marginLeft: '1rem', textDecoration: 'underline', cursor: 'pointer', background: 'none', border: 'none', color: 'inherit' }}>Retry</button>
                    </div>
                )}
                {loading ? (
                    <p className="text-muted">Synchronizing orbital event logs...</p>
                ) : events.length > 0 ? (
                    <div className="table-responsive">
                        <table className="vanguard-table">
                            <thead>
                                <tr>
                                    <th>Event Designation</th>
                                    <th>Chronology</th>
                                    <th style={{ textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {events.map(e => (
                                    <tr key={e._id}>
                                        <td style={{ fontWeight: 600 }}>{e.title}</td>
                                        <td className="text-muted">{new Date(e.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</td>
                                        <td style={{ textAlign: 'right' }}>
                                            <button
                                                className="icon-btn"
                                                style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.6rem' }}
                                                onClick={() => handleDelete(e._id)}
                                                title="Decommission Event"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="py-4 text-center text-muted">No events currently scheduled.</p>
                )}
            </div>
        </div>
    );
};

export default AdminEventManagement;
