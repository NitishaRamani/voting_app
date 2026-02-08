const User = require('../models/User');

const isAdmin = async (req, res, next) => {
  try {
    
    // req.user JWT middleware thi aave che
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access only' });
    }

    // admin che → allow
    next();

  } catch (err) {
    res.status(500).json({ message: 'Admin check failed' });
  }
};

module.exports = isAdmin;
