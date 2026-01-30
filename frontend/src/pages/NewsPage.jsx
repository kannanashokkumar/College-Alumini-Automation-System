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
            className="news-page"
        >
            <div className="page-header" style={{ marginBottom: '4rem' }}>
                <motion.h1
                    initial={{ y: -20 }}
                    animate={{ y: 0 }}
                    style={{ fontSize: '3rem' }}
                >
                    Campus News & Updates
                </motion.h1>
                <p className="text-muted">Stay informed about the latest happenings and student achievements</p>
            </div>

            <div className="news-grid mt-10" style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                {loading ? (
                    <p>Gathering news...</p>
                ) : announcements.length > 0 ? (
                    <AnimatePresence>
                        {announcements.map((item, idx) => (
                            <motion.div
                                key={item._id}
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card text-left flex gap-8 p-10"
                                style={{ position: 'relative', overflow: 'hidden' }}
                            >
                                <div className="category-blob" style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    right: '-20px',
                                    width: '100px',
                                    height: '100px',
                                    background: item.category === 'Success Story' ? 'var(--secondary)' : 'var(--primary)',
                                    filter: 'blur(60px)',
                                    opacity: 0.1
                                }} />

                                <div className="news-icon-wrapper" style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    width: '70px',
                                    height: '70px',
                                    borderRadius: '20px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexShrink: 0,
                                    boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
                                }}>
                                    {getIcon(item.category)}
                                </div>
                                <div className="news-content" style={{ flex: 1 }}>
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="text-sm font-bold uppercase tracking-wider" style={{ color: item.category === 'Success Story' ? 'var(--secondary)' : 'var(--accent)' }}>
                                            {item.category}
                                        </span>
                                        <span className="text-xs text-muted flex items-center gap-1">
                                            <Calendar size={12} /> {new Date(item.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                        </span>
                                    </div>
                                    <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem', color: 'white' }}>{item.title}</h3>
                                    <p className="text-muted" style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>{item.content}</p>
                                    <div className="mt-6 flex items-center gap-2 pt-6" style={{ borderTop: '1px solid var(--glass-border)' }}>
                                        <div className="avatar-small" style={{ width: '24px', height: '24px', fontSize: '0.6rem' }}>
                                            {item.postedBy?.name[0] || 'A'}
                                        </div>
                                        <span className="text-xs text-muted">Posted by <b style={{ color: 'var(--text-main)' }}>{item.postedBy?.name || 'Admin'}</b></span>
                                    </div>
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
