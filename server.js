require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const app = express();

// Middleware
app.use(express.json());

// Routes import
const authRoutes = require('./routes/authRoutes');
const candidateRoutes = require('./routes/candidateRoutes');
const voteRoutes = require('./routes/voteRoutes');
const adminRoutes = require('./routes/adminRoutes'); // ✅ ADD THIS

// DB connect
mongoose.connect(process.env.MONGODB_URL_LOCAL)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Routes use
app.use('/api/auth', authRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/vote', voteRoutes);
app.use('/api/admin', adminRoutes); // ✅ REGISTER ADMIN ROUTES

// Test
app.get('/', (req, res) => {
  res.send('Server running');
});

// Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server started on ${PORT}`)
);