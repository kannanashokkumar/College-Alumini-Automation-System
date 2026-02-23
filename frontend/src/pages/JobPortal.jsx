import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Briefcase, MapPin, DollarSign, Clock, Plus, Files, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import JobPostingForm from '../components/JobPostingForm';

const JobPortal = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showPostForm, setShowPostForm] = useState(false);
    const [showApplications, setShowApplications] = useState(false);
    const [myApplications, setMyApplications] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        fetchJobs();
        if (user) fetchMyApplications();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:5000/api/jobs', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setJobs(res.data.data.jobs);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchMyApplications = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/jobs/my-applications', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setMyApplications(res.data.data.applications);
        } catch (err) {
            console.error(err);
        }
    };

    const handleApply = async (jobId) => {
        const useDefault = window.confirm('Would you like to use the resume from your profile? If not, you will be prompted for a link.');

        let resumeUrl = '';
        if (!useDefault) {
            resumeUrl = prompt('Please enter your Resume URL (Google Drive/Link):');
            if (!resumeUrl) return;
        }

        try {
            await axios.post('http://localhost:5000/api/jobs/apply', { job: jobId, resumeUrl }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            alert('Application submitted!');
            fetchMyApplications();
        } catch (err) {
            alert(err.response?.data?.message || 'Application failed');
        }
    };

    const handleDelete = async (jobId) => {
        if (!window.confirm('Are you sure you want to delete this job posting? This action cannot be undone.')) return;

        try {
            await axios.delete(`http://localhost:5000/api/jobs/${jobId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            alert('Job deleted successfully');
            fetchJobs();
        } catch (err) {
            alert(err.response?.data?.message || 'Deletion failed');
        }
    };

    const isApplied = (jobId) => myApplications.some(app => app.job._id === jobId);

    return (
        <div className="job-portal-container" style={{ maxWidth: '1200px', margin: '2rem auto' }}>
            <div className="page-header flex justify-between items-end mb-12">
                <div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 800 }}>Career Hub</h1>
                    <p className="text-muted" style={{ fontSize: '1.1rem' }}>Explore opportunities posted by our elite alumni network</p>
                </div>
                <div className="flex gap-4 pb-2">
                    <button
                        className={`btn-secondary flex items-center gap-2 ${showApplications ? 'active' : ''}`}
                        onClick={() => setShowApplications(!showApplications)}
                    >
                        <Files size={18} /> My Applications
                    </button>
                    {user?.role === 'Alumni' && (
                        <button className="btn-primary flex items-center gap-2" onClick={() => setShowPostForm(true)}>
                            <Plus size={18} /> Post Opportunity
                        </button>
                    )}
                </div>
            </div>

            {showApplications ? (
                <div className="applications-section mt-8">
                    <h2>Your Reported Applications</h2>
                    <div className="alumni-grid mt-4">
                        {myApplications.length > 0 ? (
                            myApplications.map(app => (
                                <div key={app._id} className="glass-card p-6">
                                    <h3>{app.job.title}</h3>
                                    <p className="text-muted">{app.job.company}</p>
                                    <div className="status-badge" style={{
                                        marginTop: '1rem',
                                        padding: '0.3rem 0.8rem',
                                        borderRadius: '20px',
                                        display: 'inline-block',
                                        background: 'rgba(99, 102, 241, 0.2)',
                                        color: 'var(--primary)',
                                        fontSize: '0.8rem',
                                        fontWeight: '600'
                                    }}>
                                        Status: {app.status}
                                    </div>
                                </div>
                            ))
                        ) : <p>You haven't applied to any jobs yet.</p>}
                    </div>
                    <button className="btn-secondary mt-6" onClick={() => setShowApplications(false)}>Back to Jobs</button>
                </div>
            ) : (
                <div className="job-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {loading ? (
                        <p>Loading jobs...</p>
                    ) : jobs.length > 0 ? (
                        jobs.map((job) => (
                            <div key={job._id} className="glass-card job-card text-left p-8">
                                <div className="job-header flex justify-between">
                                    <div>
                                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.2rem' }}>{job.title}</h3>
                                        <p className="company-name" style={{ color: 'var(--primary)', fontWeight: '600' }}>{job.company}</p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="job-tag" style={{
                                            background: 'rgba(255,255,255,0.05)',
                                            padding: '0.2rem 0.6rem',
                                            borderRadius: '6px',
                                            fontSize: '0.75rem',
                                            height: 'fit-content'
                                        }}>{job.type}</span>
                                        {(user?.id === job.postedBy._id || user?.role === 'Admin') && (
                                            <button
                                                className="text-red-500 hover:text-red-400 p-1"
                                                onClick={() => handleDelete(job._id)}
                                                title="Delete Job"
                                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff4d4d' }}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div className="job-details mt-4 flex flex-wrap gap-4 text-muted text-sm">
                                    <div className="flex items-center gap-1"><MapPin size={14} /> {job.location}</div>
                                    <div className="flex items-center gap-1"><DollarSign size={14} /> {job.salaryRange}</div>
                                    <div className="flex items-center gap-1"><Clock size={14} /> {new Date(job.createdAt).toLocaleDateString()}</div>
                                </div>
                                <p className="job-desc mt-4 text-muted">{job.description.substring(0, 150)}...</p>
                                <div className="card-actions mt-6">
                                    <button
                                        className={`btn-primary w-full ${isApplied(job._id) ? 'btn-disabled' : ''}`}
                                        onClick={() => handleApply(job._id)}
                                        disabled={isApplied(job._id)}
                                    >
                                        {isApplied(job._id) ? 'Applied' : 'Apply Now'}
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-data glass-card w-full text-center py-10">
                            <h3>No jobs posted yet.</h3>
                            <p>Check back later or post a job if you're an alumni!</p>
                        </div>
                    )}
                </div>
            )}

            {showPostForm && <JobPostingForm onClose={() => setShowPostForm(false)} onRefresh={fetchJobs} />}
        </div>
    );
};

export default JobPortal;
