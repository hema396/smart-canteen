const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Food = require('../models/Food');

// Setup multer for image upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// GET /api/food - Get all food items
router.get('/', async (req, res) => {
    try {
        const foods = await Food.find({});
        res.json(foods);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// POST /api/food - Create a new food item (admin only in real app)
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const { name, price, category, available } = req.body;
        // If file exists use its path, else check if a URL payload was passed (fallback)
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : req.body.image;

        const newFood = new Food({
            name,
            price: Number(price),
            category: category || 'Snacks',
            image: imageUrl || '/default-food.png',
            available: available === 'true' || available === true
        });

        await newFood.save();
        res.status(201).json(newFood);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error adding food' });
    }
});

// PUT /api/food/:id - Update food item
router.put('/:id', upload.single('image'), async (req, res) => {
    try {
        const { name, price, category, available } = req.body;
        let updateData = { name, price: Number(price), category, available: available === 'true' || available === true };
        
        if (req.file) {
            updateData.image = `/uploads/${req.file.filename}`;
        }

        const updated = await Food.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.json(updated);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error updating food' });
    }
});

// DELETE /api/food/:id - Delete food item
router.delete('/:id', async (req, res) => {
    try {
        await Food.findByIdAndDelete(req.params.id);
        res.json({ message: 'Food item removed' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting food' });
    }
});

module.exports = router;
