const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
dotenv.config();

const authRoutes     = require('./routes/auth');
const recommendRoutes= require('./routes/recommend');
const userRoutes     = require('./routes/user');
const progressRoutes = require('./routes/progress');
const paymentRoutes  = require('./routes/payment');
const chatRoutes     = require('./routes/chat');
const goalRoutes     = require('./routes/goal');
const errorHandler   = require('./middleware/errorHandler');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth',    authRoutes);
app.use('/api/recommend', recommendRoutes);
app.use('/api/user',    userRoutes);
app.use('/api/progress',progressRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/chat',    chatRoutes);
app.use('/api/goal',    goalRoutes);

app.get('/api/health', (_, res) => res.json({ status: 'ok', ts: new Date() }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fitai')
  .then(() => { console.log('✅ MongoDB connected'); app.listen(PORT, () => console.log(`🚀 Server on :${PORT}`)); })
  .catch(e  => { console.error('❌ MongoDB error:', e.message); process.exit(1); });

module.exports = app;
