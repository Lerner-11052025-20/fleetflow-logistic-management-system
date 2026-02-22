import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
    MapPin, Plus, Search, ChevronDown, X,
    Filter, Clock, Truck, IndianRupee, Send,
    AlertCircle, CheckCircle2, Loader2, Route,
    Activity, Package, ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTrips } from '../hooks/useTrips';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import KPICard from '../components/common/KPICard';
import StatusPill from '../components/common/StatusPill';
import { useToast } from '../context/ToastContext';
import TripForm from '../components/trips/TripForm';

/* ── V3.0 Status Dropdown ─────────────────────────────────── */
const STATUS_OPTIONS = [
    { value: 'All', label: 'All Status', color: '' },
    { value: 'Draft', label: 'Draft', color: 'text-slate-400' },
    { value: 'Dispatched', label: 'Dispatched', color: 'text-amber-400' },
    { value: 'On Trip', label: 'On Trip', color: 'text-blue-400' },
    { value: 'Completed', label: 'Completed', color: 'text-emerald-400' },
    { value: 'Cancelled', label: 'Cancelled', color: 'text-rose-400' },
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

/* ── Inline Row Status Changer ───────────────────────────── */
const STATUS_COLOR = {
    Draft: 'text-slate-300  bg-white/5        border-white/15',
    Dispatched: 'text-amber-400  bg-amber-500/10   border-amber-500/20',
    'On Trip': 'text-blue-400   bg-blue-500/10    border-blue-500/20',
    Completed: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    Cancelled: 'text-rose-400   bg-rose-500/10    border-rose-500/20',
};

const NEXT_STATUSES = ['Draft', 'Dispatched', 'On Trip', 'Completed', 'Cancelled'];

const RowStatusChanger = ({ row, onUpdate }) => {
    const [open, setOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', h);
        return () => document.removeEventListener('mousedown', h);
    }, []);

    const handlePick = async (status) => {
        if (status === row.status) { setOpen(false); return; }
        setSaving(true);
        setOpen(false);
        await onUpdate(row._id, status);
        setSaving(false);
    };

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(v => !v)}
                disabled={saving}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest transition-all active:scale-95
                    ${STATUS_COLOR[row.status] || 'text-slate-400 bg-white/5 border-white/10'}
                    hover:brightness-125`}
            >
                {saving
                    ? <Loader2 size={11} className="animate-spin" />
                    : <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />}
                {row.status}
                {!saving && <ChevronDown size={11} className={`${open ? 'rotate-180' : ''} transition-transform`} />}
            </button>

            {open && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                    <div className="absolute top-full left-0 mt-1.5 w-40 bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl py-1.5 z-50">
                        {NEXT_STATUSES.map(s => (
                            <button
                                key={s}
                                onClick={() => handlePick(s)}
                                className={`w-full text-left px-4 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2
                                    ${s === row.status
                                        ? `${STATUS_COLOR[s]} opacity-60 cursor-default`
                                        : `${STATUS_COLOR[s]} hover:brightness-125`}`}
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                {s}
                                {s === row.status && <span className="ml-auto opacity-60 text-[8px]">current</span>}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

/* ── TripsPage ─────────────────────────────────────────────── */
const TripsPage = () => {
    const { user } = useAuth();
    const { trips, loading, fetchTrips, createTrip, updateStatus } = useTrips();

    const [formOpen, setFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const { showToast } = useToast();

    const canDispatch = [ROLES.ADMIN, ROLES.FLEET_MANAGER, ROLES.DISPATCHER].includes(user?.role);



    useEffect(() => {
        fetchTrips();
    }, [fetchTrips]);

    useEffect(() => {
        const h = setTimeout(() => setDebouncedSearch(searchTerm), 300);
        return () => clearTimeout(h);
    }, [searchTerm]);

    /* ── KPI stats ── */
    const kpis = useMemo(() => {
        const active = trips.filter(t => t.status === 'On Trip').length;
        const scheduled = trips.filter(t => t.status === 'Dispatched' || t.status === 'Draft').length;
        const completed = trips.filter(t => t.status === 'Completed').length;
        const totalFuel = trips.reduce((acc, t) => acc + (t.fuelCost || 0), 0);
        return [
            { label: 'Active Trips', value: active, icon: Truck, trend: 'up', trendValue: 'Live', color: 'from-blue-500 to-indigo-600' },
            { label: 'Scheduled', value: scheduled, icon: Clock, trend: 'up', trendValue: 'Queue', color: 'from-amber-500 to-yellow-600' },
            { label: 'Completed', value: completed, icon: CheckCircle2, trend: 'up', trendValue: 'Done', color: 'from-emerald-500 to-teal-600' },
            { label: 'Total Fuel Cost', value: Math.round(totalFuel), icon: IndianRupee, trend: 'down', trendValue: '₹', color: 'from-rose-500 to-orange-600' },
        ];
    }, [trips]);

    /* ── Filter ── */
    const filtered = useMemo(() => {
        const q = debouncedSearch.toLowerCase();
        return trips.filter(t => {
            const matchSearch =
                t.tripId?.toLowerCase().includes(q) ||
                t.origin?.toLowerCase().includes(q) ||
                t.destination?.toLowerCase().includes(q) ||
                t.vehicle?.licensePlate?.toLowerCase().includes(q) ||
                t.driver?.fullName?.toLowerCase().includes(q);
            const matchStatus = statusFilter === 'All' || t.status === statusFilter;
            return matchSearch && matchStatus;
        });
    }, [trips, debouncedSearch, statusFilter]);

    const handleStatusChange = async (id, status) => {
        try {
            await updateStatus(id, status);
            showToast(`Status updated to ${status}`);
            fetchTrips();
        } catch (err) {
            showToast(err.message || 'Failed to update status', 'error');
        }
    };

    const handleDispatch = async (data) => {
        try {
            await createTrip(data);
            showToast('Trip dispatched successfully');
            fetchTrips();
            setFormOpen(false);
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    /* ── Columns ── */
    const columns = [
        {
            key: 'tripId',
            label: 'Trip ID',
            render: (row) => <span className="font-mono text-blue-400 text-sm font-bold">{row.tripId}</span>
        },
        {
            key: 'route',
            label: 'Route',
            render: (row) => (
                <div className="flex items-center gap-2 text-sm font-medium">
                    <span className="text-slate-300">{row.origin}</span>
                    <Route size={14} className="text-slate-600 shrink-0" />
                    <span className="text-slate-300">{row.destination}</span>
                </div>
            )
        },
        {
            key: 'vehicle',
            label: 'Asset',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-white font-black tracking-tight text-sm uppercase">{row.vehicle?.licensePlate || 'N/A'}</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{row.vehicle?.modelName || 'Unknown Asset'}</span>
                </div>
            )
        },
        {
            key: 'driver',
            label: 'Driver',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-slate-200 font-bold text-sm tracking-tight">{row.driver?.fullName || 'Unassigned'}</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{row.driver?.licenseNumber || 'No License'}</span>
                </div>
            )
        },
        {
            key: 'cargoWeight',
            label: 'Load (kg)',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-white font-black text-sm tabular-nums flex items-center gap-1.5">
                        <Package size={14} className="text-slate-500" />
                        {row.cargoWeight?.toLocaleString() || '0'}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest text-left">Payload</span>
                </div>
            )
        },
        {
            key: 'fuelCost',
            label: 'Expenses',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-emerald-400 font-black text-sm tabular-nums flex items-center gap-1">
                        <IndianRupee size={12} />
                        {row.fuelCost?.toLocaleString() || '0'}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest text-left">Energy Burn</span>
                </div>
            )
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => canDispatch
                ? <RowStatusChanger row={row} onUpdate={handleStatusChange} />
                : <StatusPill status={row.status} />
        },
    ];

    return (
        <div className="animate-fade-in relative min-h-screen pb-20">
            {/* ── Page Header ── */}
            <div className="mb-10">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">
                                Dispatch Control
                            </span>
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter leading-none">
                            Trip Management
                        </h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium">
                            Monitor active dispatches, route efficiency, and fleet utilization.
                        </p>
                    </div>

                    {canDispatch && (
                        <button
                            onClick={() => setFormOpen(true)}
                            className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(37,99,235,0.2)] active:scale-95"
                        >
                            <Send size={18} />
                            Dispatch Trip
                        </button>
                    )}
                </div>

                {/* ── KPI Grid ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {kpis.map((kpi, i) => (
                        <KPICard key={i} {...kpi} loading={loading} />
                    ))}
                </div>
            </div>

            {/* ── Data Panel ── */}
            <div className="bg-[#1e293b] border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl">
                {/* Management Controls */}
                <div className="px-8 py-5 border-b border-white/5 flex flex-col lg:flex-row gap-5 items-center">
                    {/* 1. Search (Primary Action) */}
                    <div className="relative flex-1 w-full group">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="Query by trip ID, route, asset or driver..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white font-bold placeholder:text-slate-600 focus:outline-none focus:border-blue-500/30 focus:bg-white/[0.08] transition-all"
                        />
                    </div>

                    {/* 2. Tactical Refinement (Secondary Actions) */}
                    <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                        <StatusDropdown value={statusFilter} onChange={setStatusFilter} />
                    </div>

                    {/* 3. Telemetry & Cleanup */}
                    <div className="flex items-center gap-2.5 ml-auto pl-4 border-l border-white/5">
                        <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border border-white/5 rounded-2xl whitespace-nowrap">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Active Flows</span>
                            <span className="text-xs font-black text-blue-400 leading-none">{filtered.length}</span>
                        </div>

                        {(statusFilter !== 'All' || searchTerm) && (
                            <button
                                onClick={() => { setStatusFilter('All'); setSearchTerm(''); }}
                                className="p-3 bg-rose-500/10 text-rose-400 rounded-2xl hover:bg-rose-500/20 transition-all active:scale-95 flex items-center justify-center"
                                title="Reset Dispatch View"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Table */}
                <DataTable
                    columns={columns}
                    data={filtered}
                    loading={loading}
                />
            </div>

            {/* ── Empty state ── */}
            {!loading && filtered.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 animate-fade-in bg-[#1e293b] border border-white/5 rounded-[3rem] mt-8 shadow-2xl">
                    <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mb-6 border border-white/5 relative group">
                        <Route size={32} className="text-slate-600" />
                        <div className="absolute inset-0 bg-blue-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-slate-500 font-black uppercase tracking-widest text-sm">No trips found</p>
                    <p className="text-[10px] text-slate-600 mt-2 font-bold uppercase tracking-tighter">Database query returned zero matching routes</p>
                </div>
            )}

            {/* ── Trip Form ── */}
            <TripForm
                isOpen={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleDispatch}
            />
        </div>
    );
};

export default TripsPage;
