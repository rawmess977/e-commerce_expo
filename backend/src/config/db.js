import mongoose from 'mongoose';
import logger from '../utils/logger.js';
import { ENV } from './env.js';


export const connectDB = async () => {
    try {
       const conn =  await mongoose.connect(ENV.MONGO_URI);
        logger.info(`✅ MOngoDB connected: ${conn.connection.host}`)
    } catch(err){
        logger.error(`❌ MongoDB connection failed: ${err}`)
        throw err;
    }
    

}