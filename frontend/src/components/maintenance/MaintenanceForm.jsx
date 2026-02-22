import { useState, useEffect } from 'react';
import { X, Wrench, Calendar, IndianRupee, Truck, AlertCircle } from 'lucide-react';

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

    const availableVehicles = vehicles.filter(v =>
        v.status === 'Available' ||
        v.status === 'In Shop' ||
        (initialData && (v._id === initialData.vehicle?._id || v._id === initialData.vehicle))
    );

    // Shared input class — matches VehiclesPage / V3.0 spec
    const inputCls = "w-full bg-white/5 border border-white/10 rounded-2xl text-sm text-white font-bold placeholder:text-slate-600 focus:outline-none focus:border-blue-500/30 focus:bg-white/[0.08] transition-all";

    return (
        <div className="fixed inset-x-0 top-16 bottom-0 z-[1000] flex justify-end">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <form
                onSubmit={handleSubmit}
                className="relative w-full max-w-lg bg-[#0a0f1e] h-full shadow-2xl border-l border-white/5 flex flex-col animate-slide-in-right"
            >
                {/* ── Header ── */}
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-black text-amber-400 uppercase tracking-[0.2em]">
                                {initialData ? 'Edit Record' : 'New Entry'}
                            </span>
                        </div>
                        <h2 className="text-2xl font-black text-white tracking-tighter leading-none">
                            {initialData ? 'Update Service Log' : 'Maintenance Entry'}
                        </h2>
                        <p className="text-slate-500 text-sm mt-1 font-medium">
                            Record issue details and track service costs.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-white"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* ── Fields ── */}
                <div className="flex-1 overflow-y-auto p-8 space-y-6">
                    {error && (
                        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs font-bold flex items-center gap-2">
                            <AlertCircle size={14} />
                            {error}
                        </div>
                    )}

                    <div className="space-y-5">
                        {/* Vehicle */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2 px-1">
                                Affected Vehicle
                            </label>
                            <div className="relative group">
                                <Truck size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                                <select
                                    required
                                    value={formData.vehicle}
                                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                                    className={`${inputCls} pl-12 pr-4 py-3.5 appearance-none`}
                                >
                                    <option value="" className="bg-[#1e293b]">Select vehicle...</option>
                                    {availableVehicles.map(v => (
                                        <option key={v._id} value={v._id} className="bg-[#1e293b]">
                                            {v.licensePlate} ({v.modelName} — {v.status})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Service Type */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2 px-1">
                                Issue / Service Type
                            </label>
                            <div className="relative group">
                                <Wrench size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Engine Oil, Brake Replacement..."
                                    value={formData.serviceType}
                                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                                    className={`${inputCls} pl-12 pr-4 py-3.5`}
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2 px-1">
                                Detailed Description
                            </label>
                            <textarea
                                rows={3}
                                placeholder="Describe the issue or service performed..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className={`${inputCls} px-4 py-3.5 resize-none`}
                            />
                        </div>

                        {/* Date + Cost */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2 px-1">
                                    Service Date
                                </label>
                                <div className="relative group">
                                    <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                                    <input
                                        type="date"
                                        required
                                        value={formData.serviceDate}
                                        onChange={(e) => setFormData({ ...formData, serviceDate: e.target.value })}
                                        className={`${inputCls} pl-12 pr-4 py-3.5 text-xs`}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2 px-1">
                                    Est. Cost (₹)
                                </label>
                                <div className="relative group">
                                    <IndianRupee size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                                    <input
                                        type="number"
                                        required
                                        placeholder="0.00"
                                        value={formData.estimatedCost}
                                        onChange={(e) => setFormData({ ...formData, estimatedCost: e.target.value })}
                                        className={`${inputCls} pl-12 pr-4 py-3.5`}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Status Selector */}
                        <div>
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] block mb-2 px-1">
                                Maintenance Status
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { label: 'New', active: 'bg-blue-600/20 border-blue-500/40 text-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.15)]' },
                                    { label: 'In Progress', active: 'bg-amber-500/20 border-amber-500/40 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)]' },
                                    { label: 'Completed', active: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]' },
                                ].map((s) => (
                                    <button
                                        key={s.label}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, status: s.label })}
                                        className={`py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border active:scale-95 ${formData.status === s.label
                                            ? s.active
                                            : 'bg-white/5 border-white/5 text-slate-500 hover:bg-white/10 hover:text-slate-300'
                                            }`}
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Footer CTA ── */}
                <div className="p-8 border-t border-white/5 bg-[#0a0f1e]">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-[0_0_30px_rgba(37,99,235,0.2)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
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
