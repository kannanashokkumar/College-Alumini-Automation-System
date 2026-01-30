import React, { useState } from 'react';
import axios from 'axios';
import { X, Calendar as CalendarIcon, MapPin, Send } from 'lucide-react';

const EventPostingForm = ({ onClose, onRefresh }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        venue: '',
        type: 'Webinar'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/events', formData, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            alert('Event created successfully!');
            onRefresh();
            onClose();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to create event');
        }
    };

    return (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-card p-10" style={{ maxWidth: '600px', width: '90%' }}>
                <div className="flex justify-between items-center mb-6">
                    <h2>Host New Event</h2>
                    <button onClick={onClose}><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group mb-4">
                        <label>Event Title</label>
                        <input
                            className="glass-input"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                    <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group mb-4">
                            <label>Date & Time</label>
                            <input
                                type="datetime-local"
                                className="glass-input"
                                required
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                        <div className="form-group mb-4">
                            <label>Type</label>
                            <select
                                className="glass-input"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            >
                                <option value="Webinar">Webinar</option>
                                <option value="Seminar">Seminar</option>
                                <option value="Reunion">Reunion</option>
                                <option value="Workshop">Workshop</option>
                                <option value="Networking">Networking</option>
                            </select>
                        </div>
                    </div>
                    <div className="form-group mb-4">
                        <label>Venue / Link</label>
                        <input
                            className="glass-input"
                            required
                            placeholder="College Hall / Zoom Link"
                            value={formData.venue}
                            onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                        />
                    </div>
                    <div className="form-group mb-6">
                        <label>Description</label>
                        <textarea
                            className="glass-input"
                            rows="4"
                            required
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                        <Send size={18} /> Schedule Event
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EventPostingForm;
