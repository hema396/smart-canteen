const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Helper to generate a sequential order ID
const generateOrderId = async () => {
    const lastOrder = await Order.findOne({}, {}, { sort: { createdAt: -1 } });
    if (lastOrder && lastOrder.orderId) {
        const currentNumber = parseInt(lastOrder.orderId.replace('#', ''), 10);
        if (!isNaN(currentNumber)) return `#${currentNumber + 1}`;
    }
    return '#1000';
};

// GET /api/orders — All orders (admin), with optional query filters
// ?department=CSE&collegeType=Engineering&date=2026-03-29&status=Paid
router.get('/', async (req, res) => {
    try {
        const { department, collegeType, date, status } = req.query;
        const filter = {};
        if (department) filter.department = department;
        if (collegeType) filter.collegeType = collegeType;
        if (status) filter.orderStatus = status;
        if (date) {
            const start = new Date(date);
            start.setHours(0, 0, 0, 0);
            const end = new Date(date);
            end.setHours(23, 59, 59, 999);
            filter.createdAt = { $gte: start, $lte: end };
        }

        const orders = await Order.find(filter)
            .sort({ createdAt: -1 })
            .populate('userId', 'idCardNumber name role department collegeType');
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// GET /api/orders/stats — Daily sales analytics
router.get('/stats', async (req, res) => {
    try {
        // Today's stats
        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);
        const todayEnd = new Date();
        todayEnd.setHours(23, 59, 59, 999);

        const todayOrders = await Order.find({ createdAt: { $gte: todayStart, $lte: todayEnd } });
        const todayRevenue = todayOrders.reduce((sum, o) => sum + o.totalAmount, 0);

        // Last 7 days
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 6);
        weekAgo.setHours(0, 0, 0, 0);

        const weekOrders = await Order.find({ createdAt: { $gte: weekAgo } });

        // Build daily breakdown for chart
        const dailyMap = {};
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
            dailyMap[key] = { count: 0, revenue: 0 };
        }

        weekOrders.forEach(order => {
            const key = new Date(order.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
            if (dailyMap[key]) {
                dailyMap[key].count++;
                dailyMap[key].revenue += order.totalAmount;
            }
        });

        // Top selling items today
        const itemMap = {};
        todayOrders.forEach(order => {
            order.items.forEach(item => {
                if (itemMap[item.name]) {
                    itemMap[item.name] += item.quantity;
                } else {
                    itemMap[item.name] = item.quantity;
                }
            });
        });

        const topItems = Object.entries(itemMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, count]) => ({ name, count }));

        // Status breakdown
        const statusCounts = { Paid: 0, Preparing: 0, Ready: 0, Completed: 0 };
        todayOrders.forEach(o => { if (statusCounts[o.orderStatus] !== undefined) statusCounts[o.orderStatus]++; });

        res.json({
            today: {
                ordersCount: todayOrders.length,
                revenue: todayRevenue,
                statusCounts
            },
            weekChart: Object.entries(dailyMap).map(([date, data]) => ({ date, ...data })),
            topItems
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching stats' });
    }
});

// GET /api/orders/user/:userId — Orders for a specific user
router.get('/user/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// POST /api/orders — Create a new order (online payment required)
router.post('/', async (req, res) => {
    try {
        const { userId, items, totalAmount, paymentMethod, department, collegeType } = req.body;

        if (!userId || !items || !totalAmount || !paymentMethod) {
            return res.status(400).json({ message: 'Missing required order fields' });
        }

        const orderId = await generateOrderId();

        const newOrder = new Order({
            orderId,
            userId,
            department: department || '',
            collegeType: collegeType || '',
            items: items.map(item => ({
                foodId: item.foodId || item._id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image || ''
            })),
            totalAmount,
            paymentMethod,
            paymentStatus: 'PAID',
            orderStatus: 'Paid'
        });

        await newOrder.save();
        res.status(201).json(newOrder);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error creating order' });
    }
});

// PUT /api/orders/:id/status — Admin updates order status
router.put('/:id/status', async (req, res) => {
    try {
        const { orderStatus } = req.body;
        const validStatuses = ['Paid', 'Preparing', 'Ready', 'Completed'];
        if (!validStatuses.includes(orderStatus)) {
            return res.status(400).json({ message: 'Invalid order status' });
        }

        const updated = await Order.findByIdAndUpdate(
            req.params.id,
            { orderStatus },
            { new: true }
        ).populate('userId', 'name idCardNumber department collegeType');

        if (!updated) return res.status(404).json({ message: 'Order not found' });
        res.json(updated);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating order status' });
    }
});

module.exports = router;
