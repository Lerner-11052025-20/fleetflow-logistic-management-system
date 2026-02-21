import { useState, useEffect, useMemo } from 'react';
import {
    Wrench, Search, Filter, Plus, Calendar,
    AlertCircle, CheckCircle2, MoreVertical,
    Trash2, Edit2, Truck, DollarSign, Eye, ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMaintenance } from '../hooks/useMaintenance';
import { useVehicles } from '../hooks/useVehicles';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import MaintenanceForm from '../components/maintenance/MaintenanceForm';

const MaintenancePage = () => {
    const { user } = useAuth();
    const { logs, loading, fetchLogs, createLog, updateLog, deleteLog } = useMaintenance();
    const { vehicles, fetchVehicles } = useVehicles();

    const [formOpen, setFormOpen] = useState(false);
    const [editingLog, setEditingLog] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
        return () => clearTimeout(handler);
    }, [searchTerm]);

    const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.FLEET_MANAGER;
    const isRestricted = ![ROLES.ADMIN, ROLES.FLEET_MANAGER, ROLES.DISPATCHER, ROLES.SAFETY_OFFICER, ROLES.FINANCIAL_ANALYST].includes(user?.role);

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    useEffect(() => {
        fetchLogs();
        fetchVehicles(); // To get vehicle options for the form
    }, [fetchLogs, fetchVehicles]);

    const filteredLogs = useMemo(() => {
        return logs.filter(log => {
            const matchesSearch = log.vehicle?.licensePlate?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                log.serviceType?.toLowerCase().includes(debouncedSearch.toLowerCase());
            const matchesStatus = statusFilter === 'All' || log.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [logs, debouncedSearch, statusFilter]);

    const handleSubmit = async (data) => {
        try {
            if (editingLog) {
                await updateLog(editingLog._id, data);
                showToast('Maintenance log updated');
            } else {
                await createLog(data);
                showToast('New service log created');
            }
            fetchLogs();
            setFormOpen(false);
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this service log?')) {
            try {
                await deleteLog(id);
                showToast('Log deleted');
                fetchLogs();
            } catch (err) {
                showToast(err.message, 'error');
            }
        }
    };

    const columns = [
        {
            key: 'logId',
            label: 'ID',
            render: (row) => <span className="font-mono text-blue-400 text-[10px] font-bold">{row.logId}</span>
        },
        {
            key: 'vehicle',
            label: 'Asset',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-white font-bold text-xs">{row.vehicle?.licensePlate}</span>
                    <span className="text-[10px] text-slate-500">{row.vehicle?.modelName}</span>
                </div>
            )
        },
        {
            key: 'serviceType',
            label: 'Service / Issue',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-slate-200 text-xs font-medium">{row.serviceType}</span>
                    <span className="text-[10px] text-slate-500 truncate max-w-[150px]">{row.description}</span>
                </div>
            )
        },
        {
            key: 'serviceDate',
            label: 'Date',
            render: (row) => (
                <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                    <Calendar size={12} />
                    {new Date(row.serviceDate).toLocaleDateString()}
                </div>
            )
        },
        {
            key: 'estimatedCost',
            label: 'Cost',
            render: (row) => (
                <span className="text-white font-bold text-xs flex items-center gap-0.5">
                    <DollarSign size={10} className="text-emerald-500" />
                    {row.estimatedCost.toLocaleString()}
                </span>
            )
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => {
                const styles = {
                    New: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
                    'In Progress': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                    Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                };
                return (
                    <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider ${styles[row.status]}`}>
                        {row.status}
                    </span>
                );
            }
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (row) => (
                <div className="flex items-center gap-1">
                    {canEdit ? (
                        <>
                            <button onClick={() => { setEditingLog(row); setFormOpen(true); }} className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors">
                                <Edit2 size={14} />
                            </button>
                            <button onClick={() => handleDelete(row._id)} className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors">
                                <Trash2 size={14} />
                            </button>
                        </>
                    ) : (
                        <Eye size={14} className="text-slate-600" />
                    )}
                </div>
            )
        }
    ];

    if (isRestricted) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-20 h-20 rounded-3xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-6">
                    <ShieldAlert size={40} className="text-rose-500" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
                <p className="text-slate-400 max-w-sm">You do not have the required permissions to view the maintenance module.</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                        Maintenance & Service Logs
                        <div className="px-2 py-0.5 bg-rose-500/10 border border-rose-500/20 rounded-lg">
                            <Wrench size={12} className="text-rose-500" />
                        </div>
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Track vehicle health and optimize fleet performance.</p>
                </div>

                {canEdit && (
                    <button
                        onClick={() => { setEditingLog(null); setFormOpen(true); }}
                        className="btn-primary px-6 py-3 rounded-2xl text-white font-bold flex items-center gap-2 shadow-xl shadow-blue-500/20"
                    >
                        <Plus size={20} />
                        New Service Log
                    </button>
                )}
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                <div className="relative w-full md:max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search vehicle or issue..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-12 pr-4 py-3 rounded-2xl text-sm"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-xs text-slate-300 focus:outline-none focus:border-blue-500/50 appearance-none min-w-[140px]"
                    >
                        <option value="All">All Status</option>
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                        <Filter size={14} className="text-slate-500" />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Filters</span>
                    </div>
                </div>
            </div>

            {/* Table */}
            <DataTable
                columns={columns}
                data={filteredLogs}
                loading={loading}
            />

            {/* Empty State */}
            {!loading && filteredLogs.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 bg-white/[0.01] rounded-[2.5rem] border border-white/5 border-dashed mt-8">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                        <AlertCircle size={32} className="text-slate-600" />
                    </div>
                    <p className="text-slate-400 font-medium">No service records found.</p>
                </div>
            )}

            {/* Toast */}
            {toast && (
                <div className={`fixed bottom-8 right-8 z-[110] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border backdrop-blur-md animate-fade-in-up ${toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                    }`}>
                    {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                    <span className="text-sm font-bold">{toast.msg}</span>
                </div>
            )}

            {/* Form Modal */}
            <MaintenanceForm
                isOpen={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleSubmit}
                initialData={editingLog}
                vehicles={vehicles}
            />
        </div>
    );
};

export default MaintenancePage;
