import { useState, useEffect, useCallback, useMemo } from 'react';
import {
    UserPlus, Search, ShieldCheck, AlertTriangle, ShieldAlert,
    Star, Phone, MoreVertical, Edit2, Trash2, Eye, Activity, CreditCard,
    Filter, X, Users, BadgeCheck, AlertOctagon
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDrivers } from '../hooks/useDrivers';
import { driverService } from '../services/tripService';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import DriverForm from '../components/drivers/DriverForm';
import KPICard from '../components/common/KPICard';
import TacticalDropdown from '../components/common/TacticalDropdown';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

const COMPLIANCE_OPTIONS = [
    { value: 'All', label: 'All Compliance' },
    { value: 'Valid', label: 'Valid License' },
    { value: 'Expiring Soon', label: 'Expiring Soon' },
    { value: 'Expired', label: 'Expired' },
];

const DUTY_STATUS_OPTIONS = [
    { value: 'All', label: 'All Duty Status' },
    { value: 'On Duty', label: 'On Duty' },
    { value: 'Off Duty', label: 'Off Duty' },
    { value: 'Suspended', label: 'Suspended' },
];

const DriversPage = () => {
    const { user } = useAuth();
    const { drivers, loading, fetchDrivers } = useDrivers();

    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({ dutyStatus: 'All', compliance: 'All' });
    const [formOpen, setFormOpen] = useState(false);
    const [editingDriver, setEditingDriver] = useState(null);


    const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.SAFETY_OFFICER;
    const isFinancial = user?.role === ROLES.FINANCIAL_ANALYST;

    const { showToast } = useToast();


    const refreshData = useCallback(() => {
        if (!isFinancial) {
            fetchDrivers({
                search: searchTerm,
                dutyStatus: filters.dutyStatus,
                compliance: filters.compliance
            });
        }
    }, [searchTerm, filters, fetchDrivers, isFinancial]);

    useEffect(() => {
        refreshData();
    }, [refreshData]);

    const stats = useMemo(() => {
        const total = drivers.length;
        const active = drivers.filter(d => d.dutyStatus === 'On Duty').length;
        const compliantCount = drivers.filter(d => d.complianceStatus === 'Valid').length;
        const complianceRate = total > 0 ? Math.round((compliantCount / total) * 100) : 0;

        return [
            { label: 'Registered Personnel', value: total, icon: Users, color: 'from-blue-500 to-indigo-600', trend: 'up', trendValue: '+1' },
            { label: 'Active on Duty', value: active, icon: BadgeCheck, color: 'from-emerald-500 to-teal-600', trend: 'up', trendValue: `${active > 0 ? 'Live' : 'Zero'}` },
            { label: 'Compliance Health', value: complianceRate, icon: ShieldCheck, color: 'from-amber-500 to-orange-600', trend: complianceRate > 90 ? 'up' : 'down', trendValue: `${complianceRate}%` },
        ];
    }, [drivers]);

    const handleFormSubmit = async (data) => {
        try {
            if (editingDriver) {
                await driverService.getDrivers().then(() => api.put(`/drivers/${editingDriver._id}`, data)); // Using dynamic client call
                showToast('Driver profile updated');
            } else {
                await api.post('/drivers', data);
                showToast('New driver onboarded');
            }
            refreshData();
        } catch (err) {
            throw err;
        }
    };

    // Note: Using api client directly for brevity as this is a safety module
    const handleDelete = async (id) => {
        if (window.confirm('Remove this driver from the system? This action cannot be undone.')) {
            try {
                await api.delete(`/drivers/${id}`);
                showToast('Driver removed');
                refreshData();
            } catch (err) {
                showToast(err?.response?.data?.message || 'Delete failed', 'error');
            }
        }
    };

    const toggleDuty = async (driver) => {
        if (!canEdit) return;
        try {
            const nextStatus = driver.dutyStatus === 'On Duty' ? 'Off Duty' : 'On Duty';
            await api.put(`/drivers/${driver._id}`, { dutyStatus: nextStatus });
            showToast(`Status changed to ${nextStatus}`);
            refreshData();
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    if (isFinancial) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-20 h-20 rounded-3xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-6">
                    <ShieldAlert size={40} className="text-rose-500" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Private Payroll Data</h2>
                <p className="text-slate-400 max-w-sm">Access to security and personnel profiles is restricted for financial roles.</p>
            </div>
        );
    }

    const columns = [
        {
            key: 'fullName',
            label: 'Driver Identity',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-white font-black text-sm tracking-tight">{row.fullName}</span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono uppercase tracking-tighter">
                        <CreditCard size={10} className="text-blue-500/50" /> {row.licenseNumber}
                    </span>
                </div>
            )
        },
        {
            key: 'complianceStatus',
            label: 'Legal Status',
            render: (row) => {
                const statusConfigs = {
                    Valid: { color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', icon: ShieldCheck },
                    'Expiring Soon': { color: 'bg-amber-500/10 text-amber-400 border-amber-500/20', icon: AlertTriangle },
                    Expired: { color: 'bg-rose-500/10 text-rose-400 border-rose-500/20', icon: ShieldAlert },
                };
                const cfg = statusConfigs[row.complianceStatus] || statusConfigs.Valid;
                const Icon = cfg.icon;
                return (
                    <div className={`px-3 py-1 rounded-full border text-[9px] font-black uppercase tracking-[0.15em] flex items-center gap-1.5 w-fit ${cfg.color}`}>
                        <Icon size={12} />
                        {row.complianceStatus}
                    </div>
                );
            }
        },
        {
            key: 'expiry',
            label: 'License Expiry',
            render: (row) => (
                <span className={`text-xs font-black tracking-tight ${row.complianceStatus === 'Expired' ? 'text-rose-400' : 'text-white'}`}>
                    {new Date(row.licenseExpiry).toLocaleDateString()}
                </span>
            )
        },
        {
            key: 'metrics',
            label: 'Safety Rating',
            render: (row) => (
                <div className="flex items-center gap-3">
                    <div className="h-1.5 w-32 bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${row.safetyScore > 80 ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.3)]' :
                                row.safetyScore > 50 ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]' :
                                    'bg-rose-400 shadow-[0_0_10px_rgba(248,113,113,0.3)]'
                                }`}
                            style={{ width: `${row.safetyScore}%` }}
                        />
                    </div>
                    <span className="text-[11px] font-black text-white tabular-nums">{row.safetyScore}</span>
                </div>
            )
        },
        {
            key: 'completion',
            label: 'Execution',
            render: (row) => (
                <div className="flex items-center gap-1">
                    <span className="text-xs font-black text-white">{row.tripCompletionRate}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">%</span>
                </div>
            )
        },
        {
            key: 'dutyStatus',
            label: 'Duty Flow',
            render: (row) => {
                const isSuspended = row.dutyStatus === 'Suspended';
                return (
                    <button
                        disabled={!canEdit || isSuspended}
                        onClick={(e) => { e.stopPropagation(); toggleDuty(row); }}
                        className={`group flex items-center gap-2.5 px-4 py-1.5 rounded-full border transition-all ${isSuspended ? 'bg-rose-500/5 border-rose-500/20 text-rose-500' :
                            row.dutyStatus === 'On Duty' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' : 'bg-slate-800/50 border-white/5 text-slate-500'
                            }`}
                    >
                        <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isSuspended ? 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]' :
                            row.dutyStatus === 'On Duty' ? 'bg-blue-500 shadow-[0_0_8px_rgba(37,99,235,0.6)]' : 'bg-slate-600'
                            }`} />
                        <span className="text-[9px] font-black uppercase tracking-[0.2em]">{row.dutyStatus}</span>
                    </button>
                );
            }
        },
        {
            key: 'actions',
            label: 'Control',
            render: (row) => (
                <div className="flex items-center gap-2">
                    {canEdit ? (
                        <>
                            <button
                                onClick={(e) => { e.stopPropagation(); setEditingDriver(row); setFormOpen(true); }}
                                className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all active:scale-95"
                                title="Modify Profile"
                            >
                                <Edit2 size={16} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }}
                                className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all active:scale-95"
                                title="Terminate Link"
                            >
                                <Trash2 size={16} />
                            </button>
                        </>
                    ) : (
                        <div className="p-2 text-slate-600 cursor-help" title="Investigation Restricted">
                            <Eye size={16} />
                        </div>
                    )}
                </div>
            )
        }
    ];

    return (
        <div className="animate-fade-in px-4 lg:px-0 pb-20">
            {/* Tactical Header */}
            <div className="mb-10">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">
                                Personnel Management Floor
                            </span>
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-white/[0.04] border border-white/5 rounded-full">
                                <Activity size={10} className="text-emerald-400" />
                                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">System Online</span>
                            </div>
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3 leading-none">
                            Safety & Personnel
                        </h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium italic">Managing driver performance, licensing, and compliance health.</p>
                    </div>

                    {canEdit && (
                        <button
                            onClick={() => { setEditingDriver(null); setFormOpen(true); }}
                            className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(37,99,235,0.2)] active:scale-95"
                        >
                            <UserPlus size={20} />
                            Onboard Driver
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
            <div className="bg-[#1e293b] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
                <div className="px-8 py-5 border-b border-white/5 flex flex-col lg:flex-row gap-5 items-center">
                    {/* 1. Search (Primary Action) */}
                    <div className="relative flex-1 w-full group">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                        <input
                            type="text"
                            placeholder="Query name or license..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white font-bold placeholder:text-slate-600 focus:outline-none focus:border-blue-500/30 focus:bg-white/[0.08] transition-all"
                        />
                    </div>

                    {/* 2. Tactical Refinement (Secondary Actions) */}
                    <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                        <TacticalDropdown
                            icon={ShieldCheck}
                            options={COMPLIANCE_OPTIONS}
                            value={filters.compliance}
                            defaultVal="All"
                            heading="License Compliance"
                            onChange={(v) => setFilters(p => ({ ...p, compliance: v }))}
                        />

                        <TacticalDropdown
                            icon={Activity}
                            options={DUTY_STATUS_OPTIONS}
                            value={filters.dutyStatus}
                            defaultVal="All"
                            heading="Active Status"
                            onChange={(v) => setFilters(p => ({ ...p, dutyStatus: v }))}
                        />
                    </div>

                    {/* 3. Telemetry & Cleanup (Contextual feedback) */}
                    <div className="flex items-center gap-2.5 ml-auto pl-4 border-l border-white/5">
                        <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border border-white/5 rounded-2xl whitespace-nowrap">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Match Count</span>
                            <span className="text-xs font-black text-blue-400 leading-none">{drivers.length}</span>
                        </div>

                        {(searchTerm || filters.compliance !== 'All' || filters.dutyStatus !== 'All') && (
                            <button
                                onClick={() => { setSearchTerm(''); setFilters({ dutyStatus: 'All', compliance: 'All' }); }}
                                className="p-3 bg-rose-500/10 text-rose-400 rounded-2xl hover:bg-rose-500/20 transition-all active:scale-95 flex items-center justify-center"
                                title="Clear Filters"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>

                <DataTable
                    columns={columns}
                    data={drivers}
                    loading={loading}
                    onRowClick={(row) => {
                        if (canEdit) {
                            setEditingDriver(row);
                            setFormOpen(true);
                        }
                    }}
                />
            </div>

            {/* Empty State */}
            {!loading && drivers.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 animate-fade-in">
                    <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mb-6 border border-white/5 shadow-xl shadow-black/20">
                        <AlertOctagon size={36} className="text-slate-700" />
                    </div>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[11px]">Zero matching records in sector</p>
                    <p className="text-slate-600 text-[10px] mt-2 font-medium">Try adjusting your tactical search query or active filters</p>
                    {canEdit && (
                        <button
                            onClick={() => setFormOpen(true)}
                            className="mt-8 px-6 py-2.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-[10px] text-blue-400 font-black uppercase tracking-widest hover:bg-blue-500/20 transition-all active:scale-95"
                        >
                            Initiate New Onboarding
                        </button>
                    )}
                </div>
            )}

            {/* Driver Form Modal */}
            <DriverForm
                isOpen={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingDriver}
            />
        </div>
    );
};

export default DriversPage;
