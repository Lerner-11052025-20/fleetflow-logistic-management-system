import { useState, useEffect, useCallback } from 'react';
import {
    UserPlus, Search, ShieldCheck, AlertTriangle, ShieldAlert,
    Star, Phone, MoreVertical, Edit2, Trash2, Eye, Activity, CreditCard
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useDrivers } from '../hooks/useDrivers';
import { driverService } from '../services/tripService';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import DriverForm from '../components/drivers/DriverForm';
import api from '../services/api';

const DriversPage = () => {
    const { user } = useAuth();
    const { drivers, loading, fetchDrivers } = useDrivers();

    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({ dutyStatus: 'All', compliance: 'All' });
    const [formOpen, setFormOpen] = useState(false);
    const [editingDriver, setEditingDriver] = useState(null);
    const [toast, setToast] = useState(null);

    const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.SAFETY_OFFICER;
    const isFinancial = user?.role === ROLES.FINANCIAL_ANALYST;

    const showToast = useCallback((msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    }, []);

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
            label: 'Driver',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-white font-bold text-xs">{row.fullName}</span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                        <CreditCard size={10} /> {row.licenseNumber}
                    </span>
                </div>
            )
        },
        {
            key: 'complianceStatus',
            label: 'Compliance',
            render: (row) => {
                const statusConfigs = {
                    Valid: { color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', icon: ShieldCheck },
                    'Expiring Soon': { color: 'bg-amber-500/10 text-amber-400 border-amber-500/20', icon: AlertTriangle },
                    Expired: { color: 'bg-rose-500/10 text-rose-400 border-rose-500/20', icon: ShieldAlert },
                };
                const cfg = statusConfigs[row.complianceStatus] || statusConfigs.Valid;
                const Icon = cfg.icon;
                return (
                    <div className={`px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 w-fit ${cfg.color}`}>
                        <Icon size={10} />
                        {row.complianceStatus}
                    </div>
                );
            }
        },
        {
            key: 'expiry',
            label: 'License Expiry',
            render: (row) => (
                <span className={`text-[11px] font-medium ${row.complianceStatus === 'Expired' ? 'text-rose-400' : 'text-slate-400'}`}>
                    {new Date(row.licenseExpiry).toLocaleDateString()}
                </span>
            )
        },
        {
            key: 'metrics',
            label: 'Safety Score',
            render: (row) => (
                <div className="flex items-center gap-2">
                    <div className="h-1 w-12 bg-white/5 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${row.safetyScore > 80 ? 'bg-emerald-400' : row.safetyScore > 50 ? 'bg-amber-400' : 'bg-rose-400'}`} style={{ width: `${row.safetyScore}%` }} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-200">{row.safetyScore}</span>
                </div>
            )
        },
        {
            key: 'completion',
            label: 'Completion',
            render: (row) => <span className="text-[11px] text-slate-400">{row.tripCompletionRate}%</span>
        },
        {
            key: 'dutyStatus',
            label: 'Duty Status',
            render: (row) => {
                const isSuspended = row.dutyStatus === 'Suspended';
                return (
                    <button
                        disabled={!canEdit || isSuspended}
                        onClick={(e) => { e.stopPropagation(); toggleDuty(row); }}
                        className={`group flex items-center gap-2 px-3 py-1 rounded-full border transition-all ${isSuspended ? 'bg-rose-500/5 border-rose-500/20 text-rose-500' :
                            row.dutyStatus === 'On Duty' ? 'bg-blue-500/5 border-blue-500/20 text-blue-400' : 'bg-slate-800 border-white/5 text-slate-500'
                            }`}
                    >
                        <div className={`w-1.5 h-1.5 rounded-full animate-pulse-slow ${isSuspended ? 'bg-rose-500' : row.dutyStatus === 'On Duty' ? 'bg-blue-500' : 'bg-slate-600'
                            }`} />
                        <span className="text-[9px] font-bold uppercase tracking-widest">{row.dutyStatus}</span>
                    </button>
                )
            }
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (row) => (
                <div className="flex items-center gap-1">
                    {canEdit ? (
                        <>
                            <button onClick={(e) => { e.stopPropagation(); setEditingDriver(row); setFormOpen(true); }} className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg">
                                <Edit2 size={14} />
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }} className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg">
                                <Trash2 size={14} />
                            </button>
                        </>
                    ) : (
                        <span className="text-slate-600"><Eye size={14} /></span>
                    )}
                </div>
            )
        }
    ];

    return (
        <div className="animate-fade-in px-4 lg:px-0">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-4">
                        Safety & Personnel
                        <div className="flex items-center gap-2 px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                            <ShieldCheck size={12} className="text-blue-400" />
                            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Compliant Ops</span>
                        </div>
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Managing driver performance, licensing, and compliance health.</p>
                </div>

                {canEdit && (
                    <button
                        onClick={() => { setEditingDriver(null); setFormOpen(true); }}
                        className="btn-primary px-6 py-3 rounded-2xl text-white font-bold flex items-center gap-2 shadow-xl shadow-blue-500/20"
                    >
                        <UserPlus size={20} />
                        Onboard Driver
                    </button>
                )}
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                <div className="relative w-full md:max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search name or license..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-12 pr-4 py-3 rounded-2xl text-sm"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <select
                        value={filters.compliance}
                        onChange={(e) => setFilters({ ...filters, compliance: e.target.value })}
                        className="bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-xs text-slate-300 focus:outline-none focus:border-blue-500/50 appearance-none min-w-[140px]"
                    >
                        <option value="All">All Compliance</option>
                        <option value="Valid">Valid License</option>
                        <option value="Expiring Soon">Expiring Soon</option>
                        <option value="Expired">Expired</option>
                    </select>

                    <select
                        value={filters.dutyStatus}
                        onChange={(e) => setFilters({ ...filters, dutyStatus: e.target.value })}
                        className="bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-xs text-slate-300 focus:outline-none focus:border-blue-500/50 appearance-none min-w-[140px]"
                    >
                        <option value="All">All Duty Status</option>
                        <option value="On Duty">On Duty</option>
                        <option value="Off Duty">Off Duty</option>
                        <option value="Suspended">Suspended</option>
                    </select>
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

            {/* Empty State */}
            {!loading && drivers.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 bg-white/[0.01] rounded-[2.5rem] border border-white/5 border-dashed mt-8 animate-fade-in">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                        <Activity size={32} className="text-slate-600" />
                    </div>
                    <p className="text-slate-400 font-medium tracking-tight">No driver records match the current security filters.</p>
                    {canEdit && (
                        <button
                            onClick={() => setFormOpen(true)}
                            className="mt-4 text-xs text-blue-400 hover:text-blue-300 font-bold uppercase tracking-widest border-b border-blue-400/20 pb-0.5"
                        >
                            Initiate Onboarding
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

            {/* Toast Notification */}
            {toast && (
                <div className={`fixed bottom-8 right-8 z-[110] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border backdrop-blur-md animate-fade-in-up ${toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                    }`}>
                    {toast.type === 'success' ? <ShieldCheck size={20} /> : <ShieldAlert size={20} />}
                    <span className="text-sm font-bold">{toast.msg}</span>
                </div>
            )}
        </div>
    );
};

export default DriversPage;
