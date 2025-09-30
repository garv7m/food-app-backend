import mongoose from 'mongoose'
import { ENV } from './index.ts'
import { ERROR_MESSAGES } from '../constants/messages.ts';

const connectDB = async (): Promise<void> => {
  try {
    if (!ENV.MONGO_URI) {
      throw new Error(ERROR_MESSAGES.MONGO_URI_UNDEFINED);
    }
    await mongoose.connect(ENV.MONGO_URI as string)
  } catch (error) {
    console.error(ERROR_MESSAGES.DB_CONNECTION_FAILED, error)
    process.exit(1)
  }
}

export default connectDB
