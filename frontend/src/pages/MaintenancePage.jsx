import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
    Wrench, Search, Filter, Plus, Calendar,
    AlertCircle, CheckCircle2, MoreVertical,
    Trash2, Edit2, Truck, IndianRupee, Eye, ShieldAlert,
    Activity, Clock, Database, ChevronDown, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMaintenance } from '../hooks/useMaintenance';
import { useVehicles } from '../hooks/useVehicles';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import MaintenanceForm from '../components/maintenance/MaintenanceForm';
import KPICard from '../components/common/KPICard';
import { useToast } from '../context/ToastContext';

/* ── V3.0 Status Dropdown ─────────────────────────────── */
const STATUS_OPTIONS = [
    { value: 'All', label: 'All Status', color: '' },
    { value: 'New', label: 'New', color: 'text-blue-400' },
    { value: 'In Progress', label: 'In Progress', color: 'text-amber-400' },
    { value: 'Completed', label: 'Completed', color: 'text-emerald-400' },
];

const StatusDropdown = ({ value, onChange }) => {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const isActive = value !== 'All';
    const current = STATUS_OPTIONS.find(o => o.value === value) || STATUS_OPTIONS[0];

    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(v => !v)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all active:scale-[0.97] outline-none
                    ${isActive
                        ? 'bg-blue-500/10 border-blue-500/30 text-white shadow-[0_0_16px_rgba(59,130,246,0.12)]'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
            >
                <Filter size={13} className={isActive ? 'text-blue-400' : 'text-slate-500'} />
                <span className={current.color || 'text-slate-300'}>{current.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />}
                <ChevronDown size={13} className={`text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                    <div className="absolute top-full left-0 mt-2 w-48 bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl py-2 z-50 overflow-hidden">
                        <p className="px-4 pt-1 pb-2 text-[9px] font-black text-slate-600 uppercase tracking-[0.25em] border-b border-white/5">Status</p>
                        <div className="p-1.5 space-y-0.5">
                            {STATUS_OPTIONS.map(opt => {
                                const isSelected = value === opt.value;
                                return (
                                    <button
                                        key={opt.value}
                                        onClick={() => { onChange(opt.value); setOpen(false); }}
                                        className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between gap-2
                                            ${isSelected
                                                ? 'bg-blue-600/15 text-blue-400 border border-blue-500/20'
                                                : `${opt.color || 'text-slate-400'} hover:bg-white/5 hover:text-white border border-transparent`
                                            }`}
                                    >
                                        {opt.label}
                                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

const MaintenancePage = () => {
    const { user } = useAuth();
    const { logs, loading, fetchLogs, createLog, updateLog, deleteLog } = useMaintenance();
    const { vehicles, fetchVehicles } = useVehicles();

    const [formOpen, setFormOpen] = useState(false);
    const [editingLog, setEditingLog] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const { showToast } = useToast();

    const stats = useMemo(() => {
        const pending = logs.filter(l => l.status === 'New' || l.status === 'In Progress').length;
        const totalSpend = logs.reduce((acc, l) => acc + (l.actualCost || l.estimatedCost || 0), 0);
        const healthIndex = vehicles.length > 0
            ? Math.round(((vehicles.length - logs.filter(l => l.status !== 'Completed').length) / vehicles.length) * 100)
            : 100;

        return [
            { label: 'Pending Tasks', value: pending, icon: Clock, color: 'from-amber-500 to-orange-600', trend: 'up', trendValue: '4 New' },
            { label: 'Fleet Health', value: Math.max(0, healthIndex), icon: Activity, color: 'from-emerald-500 to-teal-600', trend: 'up', trendValue: '94%' },
            { label: 'Total Spend', value: Math.round(totalSpend), icon: IndianRupee, color: 'from-blue-500 to-indigo-600', trend: 'down', trendValue: '-12%' },
        ];
    }, [logs, vehicles]);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
        return () => clearTimeout(handler);
    }, [searchTerm]);

    const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.FLEET_MANAGER;
    const isRestricted = ![ROLES.ADMIN, ROLES.FLEET_MANAGER, ROLES.DISPATCHER, ROLES.SAFETY_OFFICER, ROLES.FINANCIAL_ANALYST].includes(user?.role);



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
            render: (row) => <span className="font-mono text-blue-400 text-sm font-bold">{row.logId}</span>
        },
        {
            key: 'vehicle',
            label: 'Asset',
            render: (row) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-white font-bold text-sm">{row.vehicle?.licensePlate}</span>
                    <span className="text-xs text-slate-500">{row.vehicle?.modelName}</span>
                </div>
            )
        },
        {
            key: 'serviceType',
            label: 'Service / Issue',
            render: (row) => (
                <div className="flex flex-col gap-0.5">
                    <span className="text-slate-100 text-sm font-semibold">{row.serviceType}</span>
                    <span className="text-xs text-slate-500 truncate max-w-[180px]">{row.description}</span>
                </div>
            )
        },
        {
            key: 'serviceDate',
            label: 'Date',
            render: (row) => (
                <div className="flex items-center gap-1.5 text-slate-300 text-sm font-medium">
                    <Calendar size={14} className="text-slate-500" />
                    {new Date(row.serviceDate).toLocaleDateString()}
                </div>
            )
        },
        {
            key: 'estimatedCost',
            label: 'Cost',
            render: (row) => (
                <span className="text-white font-bold text-sm flex items-center gap-1">
                    <IndianRupee size={13} className="text-emerald-500" />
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
                    <span className={`px-3 py-1 rounded-full border text-[11px] font-black uppercase tracking-widest ${styles[row.status]}`}>
                        {row.status}
                    </span>
                );
            }
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (row) => (
                <div className="flex items-center gap-2">
                    {canEdit ? (
                        <>
                            <button onClick={(e) => { e.stopPropagation(); setEditingLog(row); setFormOpen(true); }} className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all active:scale-95">
                                <Edit2 size={16} />
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all active:scale-95">
                                <Trash2 size={16} />
                            </button>
                        </>
                    ) : (
                        <button className="p-2 text-slate-600 hover:bg-white/5 rounded-xl transition-all cursor-default">
                            <Eye size={16} />
                        </button>
                    )}
                </div>
            )
        }
    ];

    if (isRestricted) {
        return (
            <div className="min-h-[80vh] flex flex-col items-center justify-center text-center animate-fade-in px-4">
                <div className="w-24 h-24 rounded-[2.5rem] bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-8 relative">
                    <ShieldAlert size={48} className="text-rose-500" />
                    <div className="absolute inset-0 bg-rose-500/5 blur-3xl rounded-full"></div>
                </div>
                <h2 className="text-4xl font-black text-white mb-3 tracking-tighter uppercase">Access Denial</h2>
                <div className="w-12 h-1 bg-rose-500/20 mb-6 mx-auto rounded-full"></div>
                <p className="text-slate-500 max-w-sm font-medium text-sm leading-relaxed">
                    You do not possess the required clearance level to access the fleet health and maintenance intelligence mainframe.
                </p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in relative min-h-screen pb-20">
            {/* Page Header */}
            <div className="mb-10">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-[10px] font-black text-rose-400 uppercase tracking-[0.2em]">
                                Fleet Health Monitor
                            </span>
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3 leading-none">
                            Maintenance & Service
                        </h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium">Track operational health, service history, and fleet longevity metrics.</p>
                    </div>

                    {canEdit && (
                        <button
                            onClick={() => { setEditingLog(null); setFormOpen(true); }}
                            className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(37,99,235,0.2)] active:scale-95"
                        >
                            <Plus size={20} />
                            Register Service
                        </button>
                    )}
                </div>

                {/* KPI Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, i) => (
                        <div key={i} className="h-44">
                            <KPICard {...stat} loading={loading} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Management Controls */}
            <div className="bg-[#1e293b] border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl">
                <div className="px-8 py-6 border-b border-white/5 flex flex-col md:flex-row gap-4 items-center justify-between">

                    {/* Glassy search */}
                    <div className="relative w-full md:max-w-sm group">
                        <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Query by asset or issue..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-full
                                       pl-11 pr-10 py-2.5 text-[13px] text-white font-medium placeholder:text-slate-500
                                       focus:outline-none focus:border-blue-500/40 focus:bg-white/[0.1]
                                       focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)] transition-all duration-200"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-white transition-colors rounded-full hover:bg-white/10"
                            >
                                <X size={13} />
                            </button>
                        )}
                    </div>

                    {/* Status filter + active count */}
                    <div className="flex items-center gap-3">
                        <StatusDropdown value={statusFilter} onChange={setStatusFilter} />

                        {(statusFilter !== 'All' || searchTerm) && (
                            <button
                                onClick={() => { setStatusFilter('All'); setSearchTerm(''); }}
                                className="group flex items-center gap-2 px-3.5 py-2.5 text-[10px] font-black text-rose-400 uppercase tracking-widest
                                    hover:text-rose-300 transition-all active:scale-95
                                    bg-rose-500/5 border border-rose-500/20 rounded-2xl"
                            >
                                <X size={12} className="group-hover:rotate-90 transition-transform" />
                                Reset
                            </button>
                        )}

                        <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-2xl">
                            <Filter size={13} className="text-slate-500" />
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                {filteredLogs.length} Results
                            </span>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <DataTable
                    columns={columns}
                    data={filteredLogs}
                    loading={loading}
                />
            </div>

            {/* Empty State */}
            {!loading && filteredLogs.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 animate-fade-in bg-[#1e293b] border border-white/5 rounded-[3rem] mt-8 shadow-2xl">
                    <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mb-6 border border-white/5 relative group">
                        <Wrench size={32} className="text-slate-600 transition-transform group-hover:rotate-45" />
                        <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <p className="text-slate-500 font-black uppercase tracking-widest text-sm">No operational records found</p>
                    <p className="text-[10px] text-slate-600 mt-2 font-bold uppercase tracking-tighter">Database query returned zero matching sets</p>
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
