const express = require('express');
const router = express.Router();
const jwtAuthMiddleware = require('../middleware/authMiddleware');
const voteController = require('../controllers/voteController');

router.post('/:id', jwtAuthMiddleware, voteController.vote);

module.exports = router;
