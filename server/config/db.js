const mongoose = require('mongoose');

const connectDB = async () => {
    console.log("Connecting to MongoDB...");

    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected Successfully");
    }
    catch (error) {
        console.log("Database Connection Failed:", error.message);
        throw error;
    }
};

module.exports = connectDB;