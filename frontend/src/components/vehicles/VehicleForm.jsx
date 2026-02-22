import { X, Save, AlertCircle, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const VehicleForm = ({ isOpen, onClose, onSubmit, initialData }) => {
    const [form, setForm] = useState({
        licensePlate: '',
        modelName: '',
        vehicleType: 'Truck',
        maxCapacity: '',
        odometer: '',
        status: 'Available'
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');

    useEffect(() => {
        if (initialData) {
            setForm(initialData);
        } else {
            setForm({
                licensePlate: '',
                modelName: '',
                vehicleType: 'Truck',
                maxCapacity: '',
                odometer: '',
                status: 'Available'
            });
        }
        setErrors({});
        setApiError('');
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const validate = () => {
        const e = {};
        if (!form.licensePlate.trim()) e.licensePlate = 'License plate is required';
        if (!form.modelName.trim()) e.modelName = 'Model name is required';
        if (!form.maxCapacity || form.maxCapacity <= 0) e.maxCapacity = 'Capacity must be positive';
        if (form.odometer === '' || form.odometer < 0) e.odometer = 'Odometer cannot be negative';

        // If editing, check odometer hasn't decreased
        if (initialData && parseFloat(form.odometer) < initialData.odometer) {
            e.odometer = `Cannot be less than current (${initialData.odometer})`;
        }
        return e;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }

        setLoading(true);
        setApiError('');
        try {
            await onSubmit(form);
            onClose();
        } catch (err) {
            setApiError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(p => ({ ...p, [name]: value }));
        setErrors(p => ({ ...p, [name]: '' }));
    };

    return (
        <div className="fixed inset-x-0 top-16 bottom-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div
                className="glass-card w-full max-w-lg rounded-[2.5rem] p-8 relative shadow-2xl animate-fade-in-up"
                onClick={e => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 text-slate-500 hover:text-white hover:bg-white/5 rounded-full transition-all"
                >
                    <X size={20} />
                </button>

                <h2 className="text-2xl font-bold text-white mb-2">
                    {initialData ? 'Edit Vehicle' : 'Register New Vehicle'}
                </h2>
                <p className="text-slate-400 text-sm mb-6">
                    {initialData ? 'Update registry details for this asset.' : 'Add a new physical asset to your fleet registry.'}
                </p>

                {apiError && (
                    <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center gap-3">
                        <AlertCircle size={18} />
                        {apiError}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">License Plate</label>
                            <input
                                type="text" name="licensePlate" value={form.licensePlate} onChange={handleChange}
                                placeholder="ABC-1234" disabled={!!initialData}
                                className={`input-field px-4 py-3 rounded-2xl text-sm ${errors.licensePlate ? 'error' : ''} ${initialData ? 'opacity-50' : ''}`}
                            />
                            {errors.licensePlate && <p className="text-rose-400 text-[10px] mt-1 ml-1">{errors.licensePlate}</p>}
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Vehicle Type</label>
                            <select
                                name="vehicleType" value={form.vehicleType} onChange={handleChange}
                                className="input-field px-4 py-3 rounded-2xl text-sm appearance-none bg-[#1e293b]"
                            >
                                <option value="Truck">Truck</option>
                                <option value="Van">Van</option>
                                <option value="Bike">Bike</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Model / Name</label>
                        <input
                            type="text" name="modelName" value={form.modelName} onChange={handleChange}
                            placeholder="e.g. Scania G-Series"
                            className={`input-field px-4 py-3 rounded-2xl text-sm ${errors.modelName ? 'error' : ''}`}
                        />
                        {errors.modelName && <p className="text-rose-400 text-[10px] mt-1 ml-1">{errors.modelName}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Max Capacity (kg)</label>
                            <input
                                type="number" name="maxCapacity" value={form.maxCapacity} onChange={handleChange}
                                placeholder="2500"
                                className={`input-field px-4 py-3 rounded-2xl text-sm ${errors.maxCapacity ? 'error' : ''}`}
                            />
                            {errors.maxCapacity && <p className="text-rose-400 text-[10px] mt-1 ml-1">{errors.maxCapacity}</p>}
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Odometer (km)</label>
                            <input
                                type="number" name="odometer" value={form.odometer} onChange={handleChange}
                                placeholder="10450"
                                className={`input-field px-4 py-3 rounded-2xl text-sm ${errors.odometer ? 'error' : ''}`}
                            />
                            {errors.odometer && <p className="text-rose-400 text-[10px] mt-1 ml-1">{errors.odometer}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Operational Status</label>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {['Available', 'On Trip', 'In Shop', 'Retired'].map(s => (
                                <button
                                    key={s} type="button" onClick={() => handleStatusChange(s)}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${form.status === s
                                        ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                                        : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/10'
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit" disabled={loading}
                        className="btn-primary w-full py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2 mt-4 shadow-xl shadow-blue-500/10 disabled:opacity-70"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                        {initialData ? 'Update Asset' : 'Register Asset'}
                    </button>
                </form>
            </div>
        </div>
    );

    function handleStatusChange(s) {
        if (s === 'Retired' && form.status !== 'Retired') {
            if (window.confirm('Warning: Setting a vehicle to Retired will remove it from active selection pools. Proceed?')) {
                setForm(p => ({ ...p, status: s }));
            }
        } else {
            setForm(p => ({ ...p, status: s }));
        }
    }
};

export default VehicleForm;
