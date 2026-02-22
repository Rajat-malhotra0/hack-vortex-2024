const mongoose = require('mongoose');

const mongo_url = process.env.MONGO_CONN;

if (!mongo_url) {
    console.error('❌ MONGO_CONN environment variable is not defined');
    process.exit(1);
}

const connectDB = async () => {
    const options = {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
    };

    let retries = 0;
    const maxRetries = 5;

    while (retries < maxRetries) {
        try {
            await mongoose.connect(mongo_url, options);
            console.log('✅ MongoDB connected successfully');
            
            // Connection event listeners
            mongoose.connection.on('error', (err) => {
                console.error('MongoDB connection error:', err);
            });

            mongoose.connection.on('disconnected', () => {
                console.warn('⚠️ MongoDB disconnected. Attempting to reconnect...');
            });

            mongoose.connection.on('reconnected', () => {
                console.log('✅ MongoDB reconnected');
            });

            // Graceful shutdown
            process.on('SIGINT', async () => {
                await mongoose.connection.close();
                console.log('MongoDB connection closed through app termination');
                process.exit(0);
            });

            return;
        } catch (err) {
            retries++;
            console.error(`❌ MongoDB connection attempt ${retries}/${maxRetries} failed:`, err.message);
            
            if (retries === maxRetries) {
                console.error('❌ Failed to connect to MongoDB after maximum retries');
                process.exit(1);
            }

            // Wait before retrying (exponential backoff)
            const delay = Math.min(1000 * Math.pow(2, retries), 10000);
            console.log(`⏳ Retrying in ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
};

// Initial connection
connectDB();

module.exports = mongoose;
