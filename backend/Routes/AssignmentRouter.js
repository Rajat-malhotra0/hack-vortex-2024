const express = require('express');
const { submitAssignment, compile, runSingleCode } = require('../Controllers/AssignmentController');
const ensureAuthenticated = require('../Middlewares/Auth');
const router = express.Router();

// Protected routes - require authentication
router.post('/submit', ensureAuthenticated, submitAssignment);
router.post('/compile', ensureAuthenticated, compile);
router.post('/run', ensureAuthenticated, runSingleCode);

module.exports = router;
