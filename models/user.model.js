const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    surname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    issuedBooks: [{
        type: Schema.Types.ObjectId,
        ref: 'Book',
        required: true
    }],
    issuedDate: {
        type: Date,
        required: true
    },
    returnDate: {
        type: Date,
        required: true
    },
    subscriptionType: {
        type: String,
        required: false
    },
    subscriptionDate: {
        type: Date,
        required: false
    }
    

}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

