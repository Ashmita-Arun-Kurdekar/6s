const express = require('express');
const Complaint = require('../models/Complaint');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

// @desc    Create complaint
router.post('/', protect, async (req, res) => {
    try {
        const complaint = await Complaint.create({
            ...req.body,
            student: req.user.id
        });

        await complaint.populate('student', 'name email roomNumber');

        res.status(201).json({
            message: '🌿 Complaint submitted successfully',
            complaint
        });

    } catch (error) {
        console.error('Create complaint error:', error);
        res.status(500).json({ 
            message: 'Server error',
            code: 'SERVER_ERROR'
        });
    }
});

// @desc    Get user's complaints
router.get('/my-complaints', protect, async (req, res) => {
    try {
        const complaints = await Complaint.find({ student: req.user.id })
            .sort({ createdAt: -1 });

        res.json(complaints);

    } catch (error) {
        console.error('Get my complaints error:', error);
        res.status(500).json({ 
            message: 'Server error',
            code: 'SERVER_ERROR'
        });
    }
});

// @desc    Get all complaints (admin only)
router.get('/all', protect, admin, async (req, res) => {
    try {
        const { status, category, priority } = req.query;
        let filter = {};

        if (status) filter.status = status;
        if (category) filter.category = category;
        if (priority) filter.priority = priority;

        const complaints = await Complaint.find(filter)
            .populate('student', 'name email roomNumber')
            .sort({ createdAt: -1 });

        // Get statistics
        const stats = {
            total: complaints.length,
            pending: complaints.filter(c => c.status === 'pending').length,
            inProgress: complaints.filter(c => c.status === 'in-progress').length,
            resolved: complaints.filter(c => c.status === 'resolved').length,
            urgent: complaints.filter(c => c.priority === 'urgent').length
        };

        res.json({
            complaints,
            stats
        });

    } catch (error) {
        console.error('Get all complaints error:', error);
        res.status(500).json({ 
            message: 'Server error',
            code: 'SERVER_ERROR'
        });
    }
});

// @desc    Update complaint (admin only)
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const { status, remarks, assignedTo } = req.body;

        const complaint = await Complaint.findById(req.params.id);
        if (!complaint) {
            return res.status(404).json({ 
                message: 'Complaint not found',
                code: 'NOT_FOUND'
            });
        }

        if (status) complaint.status = status;
        if (remarks) complaint.remarks = remarks;
        if (assignedTo) complaint.assignedTo = assignedTo;

        await complaint.save();

        res.json({
            message: '🍂 Complaint updated successfully',
            complaint
        });

    } catch (error) {
        console.error('Update complaint error:', error);
        res.status(500).json({ 
            message: 'Server error',
            code: 'SERVER_ERROR'
        });
    }
});

// @desc    Get single complaint
router.get('/:id', protect, async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('student', 'name email roomNumber');

        if (!complaint) {
            return res.status(404).json({ 
                message: 'Complaint not found',
                code: 'NOT_FOUND'
            });
        }

        // Check if user is admin or owner
        if (req.user.role !== 'admin' && complaint.student._id.toString() !== req.user.id) {
            return res.status(403).json({ 
                message: 'Access denied',
                code: 'ACCESS_DENIED'
            });
        }

        res.json(complaint);

    } catch (error) {
        console.error('Get complaint error:', error);
        res.status(500).json({ 
            message: 'Server error',
            code: 'SERVER_ERROR'
        });
    }
});

module.exports = router;