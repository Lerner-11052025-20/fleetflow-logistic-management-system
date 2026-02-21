import mongoose from 'mongoose';

const maintenanceSchema = new mongoose.Schema({
    logId: {
        type: String,
        required: true,
        unique: true,
        default: () => `MNT-${Math.floor(100000 + Math.random() * 900000)}`
    },
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Vehicle',
        required: [true, 'Please select a vehicle']
    },
    serviceType: {
        type: String,
        required: [true, 'Please specify service type'],
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    serviceDate: {
        type: Date,
        default: Date.now
    },
    estimatedCost: {
        type: Number,
        required: [true, 'Please provide estimated cost'],
        min: [0, 'Cost cannot be negative']
    },
    status: {
        type: String,
        enum: ['New', 'In Progress', 'Completed'],
        default: 'New'
    }
}, {
    timestamps: true
});

const Maintenance = mongoose.model('Maintenance', maintenanceSchema);
export default Maintenance;
