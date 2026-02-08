const Candidate = require('../models/Candidate');
const User = require('../models/User');

exports.vote = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) return res.status(404).json({ message: "Candidate not found" });

    const user = await User.findById(req.user.id);

    if (user.role === "admin") {
      return res.status(403).json({ message: "Admins are not allowed to vote" });
    }

    const now = new Date();

    // If user has voted before
    if (user.lastVoteDate) {

      //six month
      const sixMonthGap = new Date(user.lastVoteDate);
      sixMonthGap.setMonth(sixMonthGap.getMonth() + 6);

      //one year
      const oneYearGap = new Date(user.lastVoteDate);
      oneYearGap.setFullYear(oneYearGap.getFullYear() + 1);

      // Secret gap logic: user only sees generic error
      if (now < sixMonthGap && now < oneYearGap) {
        return res.status(403).json({ message: "You have already voted" });
      }
    }

    // Allow vote (same candidate OR new candidate after gap)
    candidate.votes += 1;
    await candidate.save();

    user.lastVoteDate = now;
    user.lastVotedCandidate = candidate._id;
    await user.save();

    res.status(200).json({ message: "Vote cast successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error casting vote" });
  }
};