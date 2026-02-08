// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Admin-only route to update lastVoteDate
router.put('/update-vote-date/:userId', async (req, res) => {
  try {
    const { newDate } = req.body; // pass date in body
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.lastVoteDate = new Date(newDate);
    await user.save();

    res.status(200).json({ message: "lastVoteDate updated successfully", lastVoteDate: user.lastVoteDate });
  } catch (err) {
    res.status(500).json({ message: "Error updating lastVoteDate" });
  }
});

module.exports = router;