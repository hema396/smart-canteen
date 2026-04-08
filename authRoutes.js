const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/auth/login
// Login with ID Card Number + Name + Department + CollegeType
router.post('/login', async (req, res) => {
    try {
        const { idCardNumber, name, department, collegeType } = req.body;

        if (!idCardNumber || !idCardNumber.trim()) {
            return res.status(400).json({ message: 'ID Card Number is required' });
        }

        // Determine role from ID prefix
        const id = idCardNumber.trim().toLowerCase();
        let role = 'Student';
        if (id.startsWith('admin')) role = 'Admin';
        else if (id.startsWith('staff')) role = 'Staff';
        else if (id.startsWith('vis')) role = 'Visitor';

        // Find or create user
        let user = await User.findOne({ idCardNumber: idCardNumber.trim() });

        if (!user) {
            // New user — require name for first time
            const userName = name && name.trim() ? name.trim() : `User ${idCardNumber.trim()}`;
            user = new User({
                idCardNumber: idCardNumber.trim(),
                name: userName,
                role,
                department: department || '',
                collegeType: collegeType || ''
            });
            await user.save();
        } else {
            // Update last-known department/college type if provided
            if (name && name.trim()) user.name = name.trim();
            if (department) user.department = department;
            if (collegeType) user.collegeType = collegeType;
            user.role = role; // always refresh role from ID prefix
            await user.save();
        }

        res.json({ user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error during login' });
    }
});

module.exports = router;
