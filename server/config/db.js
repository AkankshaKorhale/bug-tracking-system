const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bug_tracking_db';
  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error('\nCould not connect to MongoDB.');
    console.error(`Reason: ${error.message}`);
    console.error('Check that MongoDB is running and that MONGO_URI in server/.env is correct.\n');
    process.exit(1);
  }
};

module.exports = connectDB;
