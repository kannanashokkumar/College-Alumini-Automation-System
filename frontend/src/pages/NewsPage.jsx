import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Newspaper, Bell, Star, Info, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NewsPage = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/announcements');
            setAnnouncements(res.data.data.announcements);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getIcon = (category) => {
        switch (category) {
            case 'Success Story': return <Star size={20} color="var(--secondary)" />;
            case 'College Update': return <Info size={20} color="var(--primary)" />;
            default: return <Bell size={20} color="var(--accent)" />;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="news-page-container"
            style={{ maxWidth: '1000px', margin: '2rem auto' }}
        >
            <div className="page-header text-center" style={{ marginBottom: '4rem' }}>
                <motion.h1
                    initial={{ y: -20 }}
                    animate={{ y: 0 }}
                    style={{ fontSize: '3.5rem', fontWeight: 800 }}
                >
                    Campus Newsroom
                </motion.h1>
                <p className="text-muted" style={{ fontSize: '1.1rem' }}>Stay updated with the latest happenings and successes in our community</p>
            </div>

            <div className="news-grid mt-10" style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                {loading ? (
                    <p>Gathering news...</p>
                ) : announcements.length > 0 ? (
                    <AnimatePresence>
                        {announcements.map((item, idx) => (
                            <motion.div
                                key={item._id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card neon-border text-left p-12"
                                style={{ borderRadius: '24px' }}
                            >
                                <div className="news-header flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className="category-tag" style={{
                                            background: item.category === 'Success Story' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                                            padding: '0.4rem 1.2rem',
                                            borderRadius: '100px',
                                            fontSize: '0.75rem',
                                            fontWeight: '700',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.1em',
                                            color: item.category === 'Success Story' ? 'var(--primary)' : 'var(--text-muted)',
                                            border: '1px solid rgba(255, 255, 255, 0.1)'
                                        }}>
                                            {item.category}
                                        </div>
                                        <span className="text-xs text-muted flex items-center gap-2">
                                            <Calendar size={14} /> {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                        </span>
                                    </div>
                                    <div className="news-icon-small" style={{ opacity: 0.5 }}>
                                        {getIcon(item.category)}
                                    </div>
                                </div>

                                <div className="news-body">
                                    <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', fontWeight: 800, lineHeight: 1.2 }}>{item.title}</h3>
                                    <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '2rem' }}>{item.content}</p>
                                </div>

                                <div className="news-footer flex items-center gap-3 pt-8" style={{ borderTop: '1px solid var(--glass-border)' }}>
                                    <div className="avatar-small" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                                        {item.postedBy?.name[0] || 'A'}
                                    </div>
                                    <span className="text-sm text-muted">A report by <b style={{ color: 'white' }}>{item.postedBy?.name || 'Vanguard Command'}</b></span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                ) : (
                    <div className="no-data glass-card p-20 text-center">
                        <Newspaper size={48} className="mb-4 text-muted mx-auto" />
                        <h3>The newsroom is quiet...</h3>
                        <p className="text-muted">Check back later for fresh updates from campus!</p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default NewsPage;
