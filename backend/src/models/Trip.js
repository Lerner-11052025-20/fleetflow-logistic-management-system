import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
    tripId: {
        type: String,
        required: true,
        unique: true,
        default: () => `TRP-${Math.floor(100000 + Math.random() * 900000)}`
    },
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Vehicle',
        required: [true, 'Please assign a vehicle']
    },
    driver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver',
        required: [true, 'Please assign a driver']
    },
    origin: {
        type: String,
        required: [true, 'Origin is required']
    },
    destination: {
        type: String,
        required: [true, 'Destination is required']
    },
    cargoWeight: {
        type: Number,
        required: [true, 'Cargo weight is required'],
        min: [0, 'Weight cannot be negative']
    },
    fuelCost: {
        type: Number,
        required: [true, 'Estimated fuel cost is required']
    },
    status: {
        type: String,
        enum: ['Draft', 'Dispatched', 'On Trip', 'Completed', 'Cancelled'],
        default: 'Dispatched'
    },
    revenue: {
        type: Number,
        default: 0,
        min: 0
    }
}, {
    timestamps: true
});

const Trip = mongoose.model('Trip', tripSchema);
export default Trip;
