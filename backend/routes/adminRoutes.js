const express = require('express');
const adminController = require('../controllers/adminController');
const eventController = require('../controllers/eventController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

// General view access
router.get('/announcements', adminController.getAllAnnouncements);

// Protected flows
router.use(protect);

// Admin specific
router.get('/stats', restrictTo('Admin'), adminController.getSystemStats);
router.post('/announcements', restrictTo('Admin'), adminController.createAnnouncement);
router.get('/unverified-alumni', restrictTo('Admin'), adminController.getUnverifiedAlumni);
router.get('/all-alumni', restrictTo('Admin'), adminController.getAllAlumni);
router.patch('/approve-alumni/:id', restrictTo('Admin'), adminController.approveAlumni);
router.delete('/events/:id', restrictTo('Admin'), eventController.deleteEvent);

module.exports = router;
