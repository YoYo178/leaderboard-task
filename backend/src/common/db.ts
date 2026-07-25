import mongoose from 'mongoose';
import ENV from './env.js';
import logger from '@src/utils/logger.utils.js';

export async function connectDB() {
  try {
    const mongoURI = ENV.MONGODB_URI;
    await mongoose.connect(mongoURI);
  } catch (error) {
    logger.error('An error occured while connecting to MongoDB! More details below:');
    logger.error(error);
  }
}
