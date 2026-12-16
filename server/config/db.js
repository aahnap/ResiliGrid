const mongoose = require('mongoose');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('Database connection failed');
    console.error('Error type:', err.name);
    console.error('Error code:', err.code || 'Not available');
    process.exit(1);
  }
}

module.exports = connectDB;