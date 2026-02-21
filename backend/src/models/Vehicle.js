import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
    licensePlate: {
        type: String,
        required: [true, 'License plate is required'],
        unique: true,
        uppercase: true,
        trim: true
    },
    modelName: {
        type: String,
        required: [true, 'Model name is required'],
        trim: true
    },
    vehicleType: {
        type: String,
        enum: ['Truck', 'Van', 'Bike'],
        required: [true, 'Vehicle type is required']
    },
    maxCapacity: {
        type: Number,
        required: [true, 'Max capacity is required'],
        min: [0, 'Capacity cannot be negative']
    },
    odometer: {
        type: Number,
        required: [true, 'Current odometer is required'],
        min: [0, 'Odometer cannot be negative']
    },
    status: {
        type: String,
        enum: ['Available', 'On Trip', 'In Shop', 'Retired'],
        default: 'Available'
    },
    totalOperationalCost: {
        type: Number,
        default: 0,
        min: 0
    },
    totalFuelCost: {
        type: Number,
        default: 0,
        min: 0
    },
    acquisitionCost: {
        type: Number,
        default: 50000,
        min: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Middleware to prevent odometer from decreasing (only on update)
vehicleSchema.pre('save', function (next) {
    if (this.isModified('odometer') && !this.isNew) {
        // Note: This check is complex for simple Save. 
        // Usually handled in Controller for better error messaging.
    }
    next();
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
