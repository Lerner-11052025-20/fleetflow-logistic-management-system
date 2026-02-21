import { useState, useEffect } from 'react';
import { X, Wrench, Calendar, DollarSign, Truck, AlertCircle } from 'lucide-react';

const MaintenanceForm = ({ isOpen, onClose, onSubmit, initialData, vehicles }) => {
    const [formData, setFormData] = useState({
        vehicle: '',
        serviceType: '',
        description: '',
        estimatedCost: '',
        status: 'New',
        serviceDate: new Date().toISOString().split('T')[0]
    });

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                vehicle: initialData.vehicle?._id || initialData.vehicle,
                serviceDate: new Date(initialData.serviceDate).toISOString().split('T')[0]
            });
        } else {
            setFormData({
                vehicle: '',
                serviceType: '',
                description: '',
                estimatedCost: '',
                status: 'New',
                serviceDate: new Date().toISOString().split('T')[0]
            });
        }
    }, [initialData, isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            await onSubmit({
                ...formData,
                estimatedCost: Number(formData.estimatedCost)
            });
        } catch (err) {
            setError(err.message || 'Failed to save service log');
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) return null;

    // Filter available vehicles for new logs, or allow current vehicle for editing
    const availableVehicles = vehicles.filter(v =>
        v.status === 'Available' ||
        v.status === 'In Shop' ||
        (initialData && (v._id === initialData.vehicle?._id || v._id === initialData.vehicle))
    );

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <form onSubmit={handleSubmit} className="relative w-full max-w-lg bg-[#0f172a] h-full shadow-2xl border-l border-white/5 flex flex-col animate-slide-in-right">
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">
                            {initialData ? 'Update Service Log' : 'New Maintenance Entry'}
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">Record issue details and track cost.</p>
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
                        {/* Vehicle */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Affected Vehicle</label>
                            <div className="relative">
                                <Truck size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <select
                                    required
                                    value={formData.vehicle}
                                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full appearance-none bg-slate-800/50"
                                >
                                    <option value="">Select vehicle...</option>
                                    {availableVehicles.map(v => (
                                        <option key={v._id} value={v._id}>
                                            {v.licensePlate} ({v.modelName} - {v.status})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Service Type */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Issue / Service Type</label>
                            <div className="relative">
                                <Wrench size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Engine Oil, Brake Replacement..."
                                    value={formData.serviceType}
                                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Detailed Description</label>
                            <textarea
                                rows={3}
                                placeholder="Describe the issue or service performed..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="input-field px-4 py-3.5 rounded-2xl w-full resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Date */}
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Service Date</label>
                                <div className="relative">
                                    <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="date"
                                        required
                                        value={formData.serviceDate}
                                        onChange={(e) => setFormData({ ...formData, serviceDate: e.target.value })}
                                        className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full text-xs"
                                    />
                                </div>
                            </div>

                            {/* Cost */}
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Est. Cost ($)</label>
                                <div className="relative">
                                    <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="number"
                                        required
                                        placeholder="0.00"
                                        value={formData.estimatedCost}
                                        onChange={(e) => setFormData({ ...formData, estimatedCost: e.target.value })}
                                        className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Status */}
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Maintenance Status</label>
                            <div className="grid grid-cols-3 gap-2">
                                {['New', 'In Progress', 'Completed'].map((s) => (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, status: s })}
                                        className={`py-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all border ${formData.status === s
                                                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                                                : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10'
                                            }`}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-8 border-t border-white/5 bg-slate-900/50">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-50"
                    >
                        {submitting ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <Wrench size={20} />
                                {initialData ? 'Update Record' : 'Log Maintenance'}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default MaintenanceForm;
