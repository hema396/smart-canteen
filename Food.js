const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String, // will store path to local image or base64 URL
        required: true
    },
    category: {
        type: String,
        enum: ['Snacks', 'Drinks', 'Meals'],
        default: 'Snacks'
    },
    available: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model('Food', FoodSchema);
