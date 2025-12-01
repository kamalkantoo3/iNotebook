const mongoose = require('mongoose');

// You should name your database here, like "inotebook"
const mongoURI = "mongodb://localhost:27017";

const connectToMongo = async () => {
    try {
        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log(" Successfully connected to MongoDB");
    } catch (error) {
        console.error(" MongoDB connection failed:", error);
    }
};

module.exports = connectToMongo;
