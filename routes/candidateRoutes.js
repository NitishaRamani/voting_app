const express = require('express');
const router = express.Router();
const candidateController = require('../controllers/candidateController');
const jwtAuthMiddleware = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/adminMiddleware');

// ADD candidate (Admin only)
router.post('/add', jwtAuthMiddleware, isAdmin, candidateController.addCandidate);

// UPDATE candidate (Admin only)
router.put('/update/:id', jwtAuthMiddleware, isAdmin, candidateController.updateCandidate);

// DELETE candidate (Admin only)
router.delete('/delete/:id', jwtAuthMiddleware, isAdmin, candidateController.deleteCandidate);

// GET candidates (User + Admin both can see)
router.get('/', jwtAuthMiddleware, candidateController.getCandidates);

module.exports = router;