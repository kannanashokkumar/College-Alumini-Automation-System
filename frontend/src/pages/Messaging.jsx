import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Send, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Messaging = () => {
    const [conversations, setConversations] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const location = useLocation();

    useEffect(() => {
        fetchConversations();
        const interval = setInterval(fetchConversations, 10000); // Pool for conversations/unread counts
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (location.state?.connectWith) {
            // Find existing conversation or create a placeholder for the new contact
            const existing = conversations.find(c => c._id === location.state.connectWith);
            if (existing) {
                setActiveChat(existing);
            } else {
                // If it's a new connection, we might need to fetch the user details to show in header
                // For now, let's just use the ID and fetchMessages will handle the API part if needed
                // Usually, we'd fetch the user's name too.
                fetchUserDetails(location.state.connectWith);
            }
        }
    }, [location.state, conversations]);

    const fetchUserDetails = async (userId) => {
        try {
            const res = await axios.get(`http://localhost:5000/api/users/${userId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setActiveChat({ _id: userId, name: res.data.data.user.name });
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (activeChat) {
            fetchMessages();
            markRead(activeChat._id);
            const interval = setInterval(fetchMessages, 3000); // Pool for messages
            return () => clearInterval(interval);
        }
    }, [activeChat]);

    const fetchConversations = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/messages/conversations', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setConversations(res.data.data.conversations);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchMessages = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/messages/chat/${activeChat._id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setMessages(res.data.data.messages);
        } catch (err) {
            console.error(err);
        }
    };

    const markRead = async (otherUserId) => {
        try {
            await axios.patch(`http://localhost:5000/api/messages/read/${otherUserId}`, {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            fetchConversations(); // Update side panel unread indicators
        } catch (err) {
            console.error(err);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        try {
            await axios.post('http://localhost:5000/api/messages/send', {
                receiverId: activeChat._id,
                content: newMessage
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setNewMessage('');
            fetchMessages();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="messaging-page glass-card"
            style={{ maxWidth: '1200px', margin: '2rem auto' }}
        >
            <div className="chat-sidebar">
                <div className="sidebar-header" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--glass-border)', marginBottom: '1rem' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        Messages
                    </h3>
                </div>
                <div className="conv-list">
                    <AnimatePresence>
                        {conversations.map(conv => (
                            <motion.div
                                layout
                                key={conv._id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className={`conv-item ${activeChat?._id === conv._id ? 'active' : ''}`}
                                onClick={() => setActiveChat(conv)}
                                style={{ position: 'relative' }}
                            >
                                <div className="avatar-small">
                                    {conv.profilePhoto ? <img src={conv.profilePhoto} alt="" /> : conv.name[0]}
                                </div>
                                <div className="conv-info" style={{ flex: 1, overflow: 'hidden' }}>
                                    <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{conv.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {conv.lastMessage}
                                    </div>
                                </div>
                                {conv.unreadCount > 0 && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="unread-badge"
                                        style={{
                                            background: 'var(--secondary)',
                                            color: 'white',
                                            padding: '2px 8px',
                                            borderRadius: '20px',
                                            fontSize: '0.7rem',
                                            fontWeight: '700',
                                            position: 'absolute',
                                            right: '10px',
                                            top: '15px'
                                        }}
                                    >
                                        {conv.unreadCount}
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
            <div className="chat-area">
                {activeChat ? (
                    <>
                        <div className="chat-header" style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--glass-border)' }}>
                            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <div className="avatar-small">{activeChat.name[0]}</div>
                                {activeChat.name}
                            </h3>
                        </div>
                        <div className="message-list">
                            {messages.map((msg, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, x: msg.sender === activeChat._id ? -20 : 20 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    key={msg._id}
                                    className={`message ${msg.sender === activeChat._id ? 'received' : 'sent'}`}
                                >
                                    <div className="message-content">{msg.content}</div>
                                    <div style={{ fontSize: '0.6rem', marginTop: '4px', opacity: 0.7, textAlign: 'right' }}>
                                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <form className="chat-input" onSubmit={handleSendMessage}>
                            <input
                                type="text"
                                placeholder="Type a message..."
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                            />
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                type="submit"
                                className="btn-primary"
                            >
                                <Send size={18} />
                            </motion.button>
                        </form>
                    </>
                ) : (
                    <div className="no-chat" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'var(--text-muted)', gap: '1rem' }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>Start a New Conversation</div>
                        <p>Select a conversation from the sidebar or connect with new alumni.</p>
                        <button
                            className="btn-primary"
                            onClick={() => window.location.href = '/alumni'}
                            style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}
                        >
                            Find Alumni to Chat
                        </button>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Messaging;
