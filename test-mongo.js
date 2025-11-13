// Small test script to verify MongoDB connection using MONGODB_URI from .env
const mongoose = require('mongoose');
require('dotenv').config();

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('No MONGODB_URI found in environment');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log('Connection OK');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Connection error (full):');
    console.error(err);
    process.exit(1);
  }
}

run();
