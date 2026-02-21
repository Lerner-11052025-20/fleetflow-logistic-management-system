import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
    expenseId: {
        type: String,
        unique: true,
        default: () => `EXP-${Math.floor(100000 + Math.random() * 900000)}`
    },
    trip: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trip',
        required: [true, 'Trip reference is required']
    },
    vehicle: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Vehicle',
        required: [true, 'Vehicle reference is required']
    },
    driver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver',
        required: [true, 'Driver reference is required']
    },
    distance: {
        type: Number,
        required: [true, 'Distance covered is required'],
        min: [0, 'Distance cannot be negative']
    },
    fuelQuantity: {
        type: Number,
        required: [true, 'Fuel quantity is required'],
        min: [0, 'Quantity cannot be negative']
    },
    fuelCost: {
        type: Number,
        required: [true, 'Fuel cost is required'],
        min: [0, 'Cost cannot be negative']
    },
    miscExpense: {
        type: Number,
        default: 0,
        min: [0, 'Expense cannot be negative']
    },
    totalExpense: {
        type: Number,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['Recorded', 'Verified'],
        default: 'Recorded'
    }
}, {
    timestamps: true
});

// Calculate total expense before saving
expenseSchema.pre('save', function (next) {
    this.totalExpense = (this.fuelQuantity * this.fuelCost) + this.miscExpense;
    next();
});

const Expense = mongoose.model('Expense', expenseSchema);
export default Expense;
