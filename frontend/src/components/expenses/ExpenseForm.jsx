import { useState, useEffect, useMemo } from 'react';
import { X, Fuel, Calendar, IndianRupee, MapPin, AlertCircle, TrendingUp, Truck } from 'lucide-react';

const ExpenseForm = ({ isOpen, onClose, onSubmit, initialData, trips }) => {
    const [formData, setFormData] = useState({
        trip: '',
        distance: '',
        fuelQuantity: '',
        fuelCost: '',
        miscExpense: '0',
        date: new Date().toISOString().split('T')[0],
        status: 'Recorded'
    });

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                trip: initialData.trip?._id || initialData.trip,
                miscExpense: initialData.miscExpense.toString(),
                fuelCost: initialData.fuelCost.toString(),
                fuelQuantity: initialData.fuelQuantity.toString(),
                distance: initialData.distance.toString(),
                date: new Date(initialData.date).toISOString().split('T')[0]
            });
        } else {
            setFormData({
                trip: '',
                distance: '',
                fuelQuantity: '',
                fuelCost: '',
                miscExpense: '0',
                date: new Date().toISOString().split('T')[0],
                status: 'Recorded'
            });
        }
    }, [initialData, isOpen]);

    const totalExpense = useMemo(() => {
        const qty = Number(formData.fuelQuantity) || 0;
        const fuelPrice = Number(formData.fuelCost) || 0;
        const misc = Number(formData.miscExpense) || 0;
        return (qty * fuelPrice) + misc;
    }, [formData.fuelQuantity, formData.fuelCost, formData.miscExpense]);

    const selectedTrip = useMemo(() => {
        return trips.find(t => t._id === formData.trip);
    }, [trips, formData.trip]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            await onSubmit({
                ...formData,
                distance: Number(formData.distance),
                fuelQuantity: Number(formData.fuelQuantity),
                fuelCost: Number(formData.fuelCost),
                miscExpense: Number(formData.miscExpense),
                totalExpense // Calculated field
            });
        } catch (err) {
            setError(err.message || 'Failed to save financial record');
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-x-0 top-16 bottom-0 z-[1000] flex justify-end">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <form onSubmit={handleSubmit} className="relative w-full max-w-lg bg-[#0f172a] h-full shadow-2xl border-l border-white/5 flex flex-col animate-slide-in-right">
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">
                            {initialData ? 'Edit Expense Record' : 'Record Trip Expenses'}
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">Select a completed trip and log operational costs.</p>
                    </div>
                    <button type="button" onClick={onClose} className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-6">
                    {error && (
                        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs font-bold flex items-center gap-2">
                            <AlertCircle size={14} />
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Select Trip */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Completed Trip</label>
                            <div className="relative">
                                <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <select
                                    required
                                    value={formData.trip}
                                    onChange={(e) => setFormData({ ...formData, trip: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full appearance-none bg-slate-800/50"
                                    disabled={!!initialData}
                                >
                                    <option value="">Select completed trip...</option>
                                    {trips.map(t => (
                                        <option key={t._id} value={t._id}>
                                            {t.tripId} ({t.origin} → {t.destination})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {selectedTrip && (
                                <div className="mt-2 px-1 flex items-center gap-2 text-[10px] text-blue-400 font-medium">
                                    <Truck size={10} />
                                    Vehicle: {selectedTrip.vehicle?.licensePlate} | Driver: {selectedTrip.driver?.fullName}
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Distance */}
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Dist. Covered (km)</label>
                                <div className="relative">
                                    <TrendingUp size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="number"
                                        required
                                        placeholder="0"
                                        value={formData.distance}
                                        onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                                        className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                    />
                                </div>
                            </div>

                            {/* Date */}
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Expense Date</label>
                                <div className="relative">
                                    <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="date"
                                        required
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full text-xs"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Fuel Quantity */}
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Fuel Qty (Liters)</label>
                                <div className="relative">
                                    <Fuel size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="number"
                                        required
                                        placeholder="0.00"
                                        step="0.01"
                                        value={formData.fuelQuantity}
                                        onChange={(e) => setFormData({ ...formData, fuelQuantity: e.target.value })}
                                        className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                    />
                                </div>
                            </div>

                            {/* Fuel Cost */}
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Fuel Cost (₹)</label>
                                <div className="relative">
                                    <IndianRupee size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="number"
                                        required
                                        placeholder="0.00"
                                        step="0.01"
                                        value={formData.fuelCost}
                                        onChange={(e) => setFormData({ ...formData, fuelCost: e.target.value })}
                                        className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Misc Expense */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Miscellaneous Expenses (₹)</label>
                            <div className="relative">
                                <IndianRupee size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="number"
                                    required
                                    placeholder="0.00"
                                    step="0.01"
                                    value={formData.miscExpense}
                                    onChange={(e) => setFormData({ ...formData, miscExpense: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                />
                            </div>
                        </div>

                        {/* Total Preview */}
                        <div className="p-6 rounded-3xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-bold text-emerald-500/60 uppercase tracking-widest">Total Operation Cost</p>
                                <p className="text-2xl font-bold text-white mt-1">₹{totalExpense.toLocaleString()}</p>
                            </div>
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                                <IndianRupee size={24} className="text-emerald-500" />
                            </div>
                        </div>

                        {/* Status Toggle */}
                        {initialData && (
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Financial Status</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {['Recorded', 'Verified'].map((s) => (
                                        <button
                                            key={s}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, status: s })}
                                            className={`py-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border ${formData.status === s
                                                ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                                                : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                                                }`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-8 border-t border-white/5 bg-slate-900/50">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-emerald-500/20 active:scale-95 disabled:opacity-50"
                    >
                        {submitting ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <IndianRupee size={20} />
                                {initialData ? 'Update Financial Record' : 'Log Trip Expenses'}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ExpenseForm;
