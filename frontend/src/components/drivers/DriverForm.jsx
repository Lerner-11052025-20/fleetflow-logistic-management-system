import { useState, useEffect } from 'react';
import { X, UserCircle, CreditCard, Calendar, Phone, Activity, ShieldAlert } from 'lucide-react';

const DriverForm = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [formData, setFormData] = useState({
        fullName: '',
        licenseNumber: '',
        licenseExpiry: '',
        phone: '',
        dutyStatus: 'On Duty'
    });

    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (initialData) {
            setFormData({
                fullName: initialData.fullName || '',
                licenseNumber: initialData.licenseNumber || '',
                licenseExpiry: initialData.licenseExpiry ? new Date(initialData.licenseExpiry).toISOString().split('T')[0] : '',
                phone: initialData.phone || '',
                dutyStatus: initialData.dutyStatus || 'On Duty'
            });
        } else {
            setFormData({
                fullName: '',
                licenseNumber: '',
                licenseExpiry: '',
                phone: '',
                dutyStatus: 'On Duty'
            });
        }
    }, [initialData, isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            await onSubmit(formData);
            onClose();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to save driver profile.');
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-x-0 top-16 bottom-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <div className="relative w-full max-w-lg bg-[#0f172a] rounded-[2.5rem] shadow-2xl border border-white/5 flex flex-col animate-scale-in">
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">
                            {initialData ? 'Edit Driver Profile' : 'Onboard New Driver'}
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">Manage compliance and duty status.</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {error && (
                        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs font-bold flex items-center gap-2">
                            <ShieldAlert size={16} />
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Full Name</label>
                            <div className="relative">
                                <UserCircle size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text" required placeholder="Driver Name"
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1.5 px-1">License No.</label>
                                <div className="relative">
                                    <CreditCard size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="text" required placeholder="DL-XXXXX"
                                        value={formData.licenseNumber}
                                        onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                                        className="input-field pl-10 pr-3 py-3 rounded-xl w-full text-sm"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1.5 px-1">License Expiry</label>
                                <div className="relative">
                                    <Calendar size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="date" required
                                        value={formData.licenseExpiry}
                                        onChange={(e) => setFormData({ ...formData, licenseExpiry: e.target.value })}
                                        className="input-field pl-10 pr-3 py-3 rounded-xl w-full text-sm appearance-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Contact Phone</label>
                            <div className="relative">
                                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <input
                                    type="text" required placeholder="+1 555 000 0000"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-2 px-1">Initial Duty Status</label>
                            <div className="relative">
                                <Activity size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                <select
                                    value={formData.dutyStatus}
                                    onChange={(e) => setFormData({ ...formData, dutyStatus: e.target.value })}
                                    className="input-field pl-12 pr-4 py-3.5 rounded-2xl w-full appearance-none bg-slate-800/50"
                                >
                                    <option value="On Duty">On Duty</option>
                                    <option value="Off Duty">Off Duty</option>
                                    <option value="Suspended">Suspended</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </form>

                <div className="p-8 border-t border-white/5 flex gap-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-slate-300 font-bold rounded-2xl transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={submitting}
                        className="flex-[2] py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-3"
                    >
                        {submitting ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Save Driver'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DriverForm;
