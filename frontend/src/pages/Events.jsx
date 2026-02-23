import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, MapPin, Users, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import EventPostingForm from '../components/EventPostingForm';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/events', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setEvents(res.data.data.events);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (eventId) => {
        try {
            await axios.post(`http://localhost:5000/api/events/register/${eventId}`, {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            alert('Successfully registered!');
            fetchEvents();
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="events-page" style={{ paddingTop: '2rem' }}>
            <div className="page-header flex justify-between items-end mb-12">
                <div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 800 }}>Upcoming Events</h1>
                    <p className="text-muted" style={{ fontSize: '1.1rem' }}>Reunions, webinars, and workshops</p>
                </div>
                {user?.role === 'Admin' && (
                    <button className="btn-primary flex items-center gap-2" onClick={() => setShowForm(true)}>
                        <Plus size={18} /> Create Event
                    </button>
                )}
            </div>

            {showForm && <EventPostingForm onClose={() => setShowForm(false)} onRefresh={fetchEvents} />}

            <div className="events-grid">
                {loading ? (
                    <p>Loading events...</p>
                ) : events.length > 0 ? (
                    events.map((event) => (
                        <div key={event._id} className="glass-card event-card">
                            <div className="event-date-badge">
                                <span className="month">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                                <span className="day">{new Date(event.date).getDate()}</span>
                            </div>
                            <div className="event-content">
                                <span className="event-type-tag">{event.type}</span>
                                <h3>{event.title}</h3>
                                <div className="event-meta">
                                    <div className="meta-item"><MapPin size={16} /> {event.venue}</div>
                                    <div className="meta-item"><Calendar size={16} /> {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                    <div className="meta-item"><Users size={16} /> {event.attendees.length} attending</div>
                                </div>
                                <p className="event-desc">{event.description.substring(0, 100)}...</p>
                                <div className="card-actions">
                                    <button
                                        className="btn-primary w-full"
                                        onClick={() => handleRegister(event._id)}
                                        disabled={event.attendees.includes(user?._id)}
                                    >
                                        {event.attendees.includes(user?._id) ? 'Registered' : 'Register Now'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-data glass-card">
                        <h3>No upcoming events.</h3>
                        <p>Check back later for exciting seminars and meetups!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Events;
