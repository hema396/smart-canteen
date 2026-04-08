const mongoose = require('mongoose');

const OrderItemSchema = new mongoose.Schema({
    foodId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Food'
    },
    name: String,
    price: Number,
    quantity: Number,
    image: String
});

const OrderSchema = new mongoose.Schema({
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    // Denormalized for easy admin filtering
    department: {
        type: String,
        default: ''
    },
    collegeType: {
        type: String,
        default: ''
    },
    items: [OrderItemSchema],
    totalAmount: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['PAID'],
        default: 'PAID'
    },
    paymentMethod: {
        type: String,
        enum: ['UPI', 'CARD', 'QR', 'GPAY', 'PHONEPE', 'PAYTM'],
        required: true
    },
    orderStatus: {
        type: String,
        enum: ['Paid', 'Preparing', 'Ready', 'Completed'],
        default: 'Paid'
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
