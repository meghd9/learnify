import mongoose from 'mongoose'; // Importing mongoose for interacting with MongoDB
import config from '../config/config'; // Importing configuration settings for the database connection

/**
 * Function to establish a connection to the MongoDB database.
 *
 * This asynchronous function uses the MongoDB URI from the configuration settings to connect to the database.
 * It handles connection success and failure by logging appropriate messages.
 *
 * @async
 * @function ConnectDataBase
 * @throws {Error} Throws an error if the connection to MongoDB fails.
 * 
 * @example
 * // Usage example:
 * ConnectDataBase().then(() => {
 *   console.log('Database connected successfully');
 * }).catch(error => {
 *   console.error('Database connection failed', error);
 * });
 */
const ConnectDataBase = async (): Promise<void> => {
    try {
        const mongoUri = config.mongoUri;
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log('MongoDB has been connected successfully!');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
}

export default ConnectDataBase;
