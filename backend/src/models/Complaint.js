const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        minlength: [5, 'Title must be at least 5 characters']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [10, 'Description must be at least 10 characters']
    },
    category: {
        type: String,
        required: true,
        enum: ['plumbing', 'electrical', 'carpentry', 'cleaning', 'other']
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'resolved', 'rejected'],
        default: 'pending'
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    assignedTo: {
        type: String,
        default: null
    },
    remarks: {
        type: String,
        default: ''
    },
    attachments: [{
        filename: String,
        url: String
    }],
    resolvedAt: {
        type: Date
    }
}, {
    timestamps: true
});

// Update timestamp on save
complaintSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    
    // Set resolvedAt when status changes to resolved
    if (this.isModified('status') && this.status === 'resolved' && !this.resolvedAt) {
        this.resolvedAt = Date.now();
    }
    next();
});

module.exports = mongoose.model('Complaint', complaintSchema);