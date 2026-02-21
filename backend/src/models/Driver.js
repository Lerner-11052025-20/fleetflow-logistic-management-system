import mongoose from 'mongoose';

const driverSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [true, 'Please provide driver full name'],
        trim: true
    },
    licenseNumber: {
        type: String,
        required: [true, 'Please provide license number'],
        unique: true,
        trim: true
    },
    licenseExpiry: {
        type: Date,
        required: [true, 'Please provide license expiry date']
    },
    phone: {
        type: String,
        required: [true, 'Please provide phone number']
    },
    dutyStatus: {
        type: String,
        enum: ['On Duty', 'Off Duty', 'Suspended'],
        default: 'On Duty'
    },
    isAssigned: {
        type: Boolean,
        default: false
    },
    currentTrip: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trip',
        default: null
    },
    // Performance Metrics
    safetyScore: {
        type: Number,
        min: 0,
        max: 100,
        default: 100
    },
    tripCompletionRate: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
    },
    complaintCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for Compliance Status
driverSchema.virtual('complianceStatus').get(function () {
    if (!this.licenseExpiry) return 'Expired';
    const now = new Date();
    const expiry = new Date(this.licenseExpiry);

    if (expiry < now) return 'Expired';

    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    if (expiry <= thirtyDaysFromNow) return 'Expiring Soon';

    return 'Valid';
});

// Pre-save hook to auto-suspend if license is expired
driverSchema.pre('save', function (next) {
    if (this.complianceStatus === 'Expired') {
        this.dutyStatus = 'Suspended';
    }
    next();
});

const Driver = mongoose.model('Driver', driverSchema);
export default Driver;
