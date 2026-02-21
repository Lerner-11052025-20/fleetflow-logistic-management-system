import { useState, useEffect, useCallback } from 'react';
import { Truck, Send, Search, Filter, AlertCircle, CheckCircle2, ChevronRight, MapPin, Eye, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTrips } from '../hooks/useTrips';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import TripForm from '../components/trips/TripForm';

const TripDispatcherPage = () => {
    const { user } = useAuth();
    const { trips, loading, fetchTrips, createTrip, updateStatus } = useTrips();

    const [formOpen, setFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [toast, setToast] = useState(null);

    const canDispatch = user?.role === ROLES.ADMIN || user?.role === ROLES.DISPATCHER;
    const isFleetManager = user?.role === ROLES.FLEET_MANAGER;
    const isRestricted = user?.role === ROLES.SAFETY_OFFICER || user?.role === ROLES.FINANCIAL_ANALYST;

    const showToast = useCallback((msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    }, []);

    useEffect(() => {
        if (!isRestricted) fetchTrips();
    }, [fetchTrips, isRestricted]);

    const handleDispatch = async (data) => {
        try {
            await createTrip(data);
            showToast('Trip dispatched successfully!');
            fetchTrips();
        } catch (err) {
            throw err; // Form component handles local error display
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await updateStatus(id, status);
            showToast(`Trip status updated to ${status}`);
            fetchTrips();
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    if (isRestricted) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-6">
                    <ShieldAlert size={40} className="text-amber-500" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Operations Access Restricted</h2>
                <p className="text-slate-400 max-w-sm">
                    Dispatch operations are reserved for Admin and Dispatcher roles. Your profile as a <span className="text-amber-400 font-bold capitalize">{user?.role?.replace('_', ' ')}</span> does not have access.
                </p>
            </div>
        );
    }

    const columns = [
        {
            key: 'tripId',
            label: 'ID',
            render: (row) => <span className="font-mono text-blue-400 text-xs font-bold">{row.tripId}</span>
        },
        {
            key: 'vehicle',
            label: 'Asset',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-white font-bold text-xs">{row.vehicle?.licensePlate}</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider">{row.vehicle?.modelName}</span>
                </div>
            )
        },
        {
            key: 'driver',
            label: 'Operator',
            render: (row) => <span className="text-slate-300 text-sm">{row.driver?.fullName}</span>
        },
        {
            key: 'route',
            label: 'Route',
            render: (row) => (
                <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-400">{row.origin}</span>
                    <ChevronRight size={12} className="text-slate-600" />
                    <span className="text-white">{row.destination}</span>
                </div>
            )
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => {
                const styles = {
                    Draft: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
                    Dispatched: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
                    'On Trip': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                    Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                    Cancelled: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                };
                return (
                    <span className={`px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${styles[row.status]}`}>
                        {row.status}
                    </span>
                );
            }
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (row) => (
                canDispatch && !['Completed', 'Cancelled'].includes(row.status) ? (
                    <select
                        onChange={(e) => handleStatusUpdate(row._id, e.target.value)}
                        className="bg-slate-800 text-[10px] font-bold text-slate-400 border border-white/5 px-2 py-1 rounded-lg focus:outline-none hover:border-blue-500/50 transition-all cursor-pointer"
                        value={row.status}
                    >
                        <option value="Dispatched">Dispatched</option>
                        <option value="On Trip">On Trip</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                ) : (
                    <span className="text-slate-700 italic text-[10px] flex items-center gap-1">
                        <Eye size={12} />
                        {isFleetManager ? 'Locked' : 'View Only'}
                    </span>
                )
            )
        }
    ];

    return (
        <div className="animate-fade-in relative">
            {/* Toast Notification */}
            {toast && (
                <div className={`fixed top-24 right-8 z-[110] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border backdrop-blur-md animate-fade-in-up ${toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                    }`}>
                    {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                    <span className="text-sm font-bold">{toast.msg}</span>
                </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                        Trip Dispatcher
                        {isFleetManager && <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full border border-white/5 uppercase tracking-widest font-bold">Observer Mode</span>}
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Real-time logistics control and resource assignment.</p>
                </div>

                {canDispatch && (
                    <button
                        onClick={() => setFormOpen(true)}
                        className="btn-primary px-6 py-3 rounded-2xl text-white font-bold flex items-center gap-2 shadow-xl shadow-blue-500/20"
                    >
                        <Send size={18} />
                        Dispatch Trip
                    </button>
                )}
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                <div className="relative w-full md:max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search Trip ID, Vehicle or Operator..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-12 pr-4 py-3 rounded-2xl text-sm"
                    />
                </div>

                <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                    <Filter size={14} className="text-slate-500" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Ops</span>
                </div>
            </div>

            <DataTable
                columns={columns}
                data={trips.filter(t =>
                    t.tripId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    t.vehicle?.licensePlate?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    t.driver?.fullName?.toLowerCase().includes(searchTerm.toLowerCase())
                )}
                loading={loading}
            />

            {/* Empty State */}
            {!loading && trips.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                        <MapPin size={32} className="text-slate-600" />
                    </div>
                    <p className="text-slate-400 font-medium">No active trips dispatched.</p>
                    {canDispatch && (
                        <button
                            onClick={() => setFormOpen(true)}
                            className="mt-4 text-sm text-blue-400 hover:text-blue-300 font-bold"
                        >
                            Dispatch your first fleet operation
                        </button>
                    )}
                </div>
            )}

            <TripForm
                isOpen={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleDispatch}
            />
        </div>
    );
};

export default TripDispatcherPage;
