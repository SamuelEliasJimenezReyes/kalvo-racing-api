import mongoose from 'mongoose';

const DraftSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    status: {
        type: String,
        enum: ['DRAFT', 'SUBMITTED'],
        default: 'DRAFT'
    },
    data: {
        type: Object,
        default: {}
    },
    lastUpdatedAt: {
        type: Date,
        default: Date.now
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export const Draft = mongoose.model('Draft', DraftSchema);
