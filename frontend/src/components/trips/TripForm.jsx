import { useState, useEffect } from 'react';
import { X, Send, Truck, UserCircle, Scale, Fuel, MapPin } from 'lucide-react';
import { useVehicles } from '../../hooks/useVehicles';
import { useDrivers } from '../../hooks/useDrivers';

const TripForm = ({ isOpen, onClose, onSubmit }) => {
    const { vehicles, fetchVehicles } = useVehicles();
    const { drivers, fetchDrivers } = useDrivers();

    const [formData, setFormData] = useState({
        vehicle: '',
        driver: '',
        cargoWeight: '',
        origin: '',
        destination: '',
        fuelCost: ''
    });

    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            fetchVehicles({ status: 'Available' });
            fetchDrivers({ dutyStatus: 'On Duty', isAssigned: false });
        }
    }, [isOpen, fetchVehicles, fetchDrivers]);

    const selectedVehicle = vehicles.find(v => v._id === formData.vehicle);
    const isOverweight = selectedVehicle && Number(formData.cargoWeight) > selectedVehicle.maxCapacity;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isOverweight) return;

        setSubmitting(true);
        setError('');
        try {
            // Parse numbers to ensure backend validation works correctly
            const payload = {
                ...formData,
                cargoWeight: Number(formData.cargoWeight),
                fuelCost: Number(formData.fuelCost)
            };
            await onSubmit(payload);
            setFormData({
                vehicle: '',
                driver: '',
                cargoWeight: '',
                origin: '',
                destination: '',
                fuelCost: ''
            });
            onClose();
        } catch (err) {
            // Use err.message since our api interceptor normalizes errors to standard Error objects
            setError(err.message || 'Dispatch failed. Check availability.');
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
                        <h2 className="text-2xl font-bold text-white tracking-tight">Dispatch New Trip</h2>
                        <p className="text-slate-400 text-sm mt-1">Assign resources and optimize fuel cost.</p>
                    </div>
                    <button type="button" onClick={onClose} className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400">
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-6">
                    {error && (
                        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs font-bold animate-shake">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Vehicle Selection */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Assign Vehicle</label>
                            <div className="relative">
                                <Truck size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <select
                                    required
                                    value={formData.vehicle}
                                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full appearance-none bg-slate-800/50"
                                >
                                    <option value="">Select available vehicle...</option>
                                    {vehicles.map(v => (
                                        <option key={v._id} value={v._id}>{v.licensePlate} ({v.modelName} - {v.maxCapacity}kg)</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Cargo Weight */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Cargo Weight (kg)</label>
                            <div className="relative">
                                <Scale size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="number"
                                    required
                                    placeholder="Enter payload weight..."
                                    value={formData.cargoWeight}
                                    onChange={(e) => setFormData({ ...formData, cargoWeight: e.target.value })}
                                    className={`input-field pl-12 pr-4 py-3.5 rounded-2xl w-full ${isOverweight ? 'border-rose-500/50 bg-rose-500/5' : ''}`}
                                />
                            </div>
                            {isOverweight && (
                                <p className="text-[10px] text-rose-500 font-bold mt-2 ml-1 uppercase tracking-wider animate-pulse transition-all">
                                    ⚠ Payload exceeds vehicle capacity ({selectedVehicle.maxCapacity}kg)
                                </p>
                            )}
                        </div>

                        {/* Driver Selection */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Assign Driver</label>
                            <div className="relative">
                                <UserCircle size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <select
                                    required
                                    value={formData.driver}
                                    onChange={(e) => setFormData({ ...formData, driver: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full appearance-none bg-slate-800/50"
                                >
                                    <option value="">Select available driver...</option>
                                    {drivers.map(d => (
                                        <option key={d._id} value={d._id}>{d.fullName} ({d.phone})</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4">
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1.5 px-1">Origin</label>
                                <div className="relative">
                                    <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="text" required placeholder="From..."
                                        value={formData.origin}
                                        onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                                        className="input-field pl-10 pr-3 py-3 rounded-xl w-full text-sm"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1.5 px-1">Destination</label>
                                <div className="relative">
                                    <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="text" required placeholder="To..."
                                        value={formData.destination}
                                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                        className="input-field pl-10 pr-3 py-3 rounded-xl w-full text-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Est. Fuel Cost (₹)</label>
                            <div className="relative">
                                <Fuel size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="number"
                                    required
                                    placeholder="0.00"
                                    value={formData.fuelCost}
                                    onChange={(e) => setFormData({ ...formData, fuelCost: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-8 border-t border-white/5 bg-slate-900/50">
                    <button
                        type="submit"
                        disabled={submitting || isOverweight}
                        className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${isOverweight
                            ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-500/20 active:scale-95'
                            }`}
                    >
                        {submitting ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <Send size={20} />
                                Dispatch Trip
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TripForm;
