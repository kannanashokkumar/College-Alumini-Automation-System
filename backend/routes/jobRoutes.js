const express = require('express');
const jobController = require('../controllers/jobController');
const jobApplicationController = require('../controllers/jobApplicationController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/create', restrictTo('Alumni'), jobController.createJob);
router.get('/', jobController.getAllJobs);

// Applications
router.post('/apply', restrictTo('Alumni'), jobApplicationController.applyToJob);
router.get('/my-applications', restrictTo('Alumni'), jobApplicationController.getMyApplications);
router.get('/:jobId/applications', restrictTo('Alumni'), jobApplicationController.getApplicationsForJob);

router.delete('/:id', restrictTo('Alumni'), jobController.deleteJob);

module.exports = router;
