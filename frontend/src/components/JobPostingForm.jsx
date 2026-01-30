import React, { useState } from 'react';
import axios from 'axios';
import { X } from 'lucide-react';

const JobPostingForm = ({ onClose, onRefresh }) => {
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        type: 'Full-time',
        salaryRange: '',
        description: '',
        requirements: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = {
                ...formData,
                requirements: formData.requirements.split(',').map(r => r.trim())
            };
            await axios.post('http://localhost:5000/api/jobs/create', data, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            onRefresh();
            onClose();
        } catch (err) {
            alert('Failed to post job');
        }
    };

    return (
        <div className="modal-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-card p-10" style={{ maxWidth: '600px', width: '90%', maxHeight: '90vh', overflowY: 'auto' }}>
                <div className="flex justify-between items-center mb-6">
                    <h3>Post New Opportunity</h3>
                    <button onClick={onClose}><X size={20} /></button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="form-group mb-4">
                        <label>Job Title</label>
                        <input name="title" className="glass-input" onChange={handleChange} required />
                    </div>
                    <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group mb-4">
                            <label>Company</label>
                            <input name="company" className="glass-input" onChange={handleChange} required />
                        </div>
                        <div className="form-group mb-4">
                            <label>Location</label>
                            <input name="location" className="glass-input" onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group mb-4">
                            <label>Type</label>
                            <select name="type" className="glass-input" onChange={handleChange}>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Internship">Internship</option>
                                <option value="Contract">Contract</option>
                            </select>
                        </div>
                        <div className="form-group mb-4">
                            <label>Salary Range</label>
                            <input name="salaryRange" className="glass-input" placeholder="e.g. $50k - $70k" onChange={handleChange} />
                        </div>
                    </div>
                    <div className="form-group mb-4">
                        <label>Requirements (comma separated)</label>
                        <input name="requirements" className="glass-input" onChange={handleChange} />
                    </div>
                    <div className="form-group mb-6">
                        <label>Description</label>
                        <textarea name="description" className="glass-input" rows="4" onChange={handleChange} required />
                    </div>
                    <button type="submit" className="btn-primary w-full">Broadcast Job</button>
                </form>
            </div>
        </div>
    );
};

export default JobPostingForm;
