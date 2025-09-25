const mongoose = require('mongoose');

function connectDB() {
    const dbURI = process.env.MONGO_URI;
    mongoose.connect(dbURI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })

    const db = mongoose.connection;
    db.on('error', console.error.bind(console, 'connection error:'));
    db.once('open', function() {
        console.log("Connected to MongoDB successfully");
    });
}

module.exports = connectDB;
