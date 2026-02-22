import { useState, useEffect, useMemo } from 'react';
import {
    Fuel, Search, Filter as FilterIcon, Plus, Calendar,
    AlertCircle, CheckCircle2, Trash2, Edit2,
    Truck, IndianRupee, Wallet, ArrowUpRight,
    TrendingUp, ShieldAlert, Eye, Activity, X, TrendingDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../hooks/useExpenses';
import { useTrips } from '../hooks/useTrips';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import ExpenseForm from '../components/expenses/ExpenseForm';
import KPICard from '../components/common/KPICard';
import TacticalDropdown from '../components/common/TacticalDropdown';
import { useToast } from '../context/ToastContext';

const STATUS_OPTIONS = [
    { value: 'All', label: 'All Audits' },
    { value: 'Recorded', label: 'Recorded' },
    { value: 'Verified', label: 'Verified' },
];

const ExpensePage = () => {
    const { user } = useAuth();
    const { expenses, loading, fetchExpenses, createExpense, updateExpense, deleteExpense } = useExpenses();
    const { trips, fetchTrips } = useTrips();

    const [formOpen, setFormOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const { showToast } = useToast();

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
        return () => clearTimeout(handler);
    }, [searchTerm]);

    const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.FINANCIAL_ANALYST;



    useEffect(() => {
        fetchExpenses();
        fetchTrips({ status: 'Completed' });
    }, [fetchExpenses, fetchTrips]);

    const filteredExpenses = useMemo(() => {
        return expenses.filter(exp => {
            const matchesSearch = exp.trip?.tripId?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                exp.vehicle?.licensePlate?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                exp.driver?.fullName?.toLowerCase().includes(debouncedSearch.toLowerCase());
            const matchesStatus = statusFilter === 'All' || exp.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [expenses, debouncedSearch, statusFilter]);

    const totals = useMemo(() => {
        return filteredExpenses.reduce((acc, curr) => ({
            fuel: acc.fuel + (curr.fuelQuantity * curr.fuelCost),
            misc: acc.misc + curr.miscExpense,
            total: acc.total + curr.totalExpense,
            distance: acc.distance + curr.distance
        }), { fuel: 0, misc: 0, total: 0, distance: 0 });
    }, [filteredExpenses]);

    const stats = useMemo(() => [
        { label: 'Total Expenditure', value: totals.total, icon: IndianRupee, color: 'from-emerald-500 to-teal-600', trend: 'up', trendValue: 'Live' },
        { label: 'Fuel Operation Cost', value: totals.fuel, icon: Fuel, color: 'from-blue-500 to-indigo-600', trend: 'down', trendValue: '4.2%' },
        { label: 'Operational Misc', value: totals.misc, icon: Wallet, color: 'from-amber-500 to-orange-600', trend: 'up', trendValue: 'Normal' },
        { label: 'Asset Utilization', value: totals.distance, icon: TrendingUp, color: 'from-slate-700 to-slate-800', trend: 'up', trendValue: '88%' },
    ], [totals]);

    const handleSubmit = async (data) => {
        try {
            if (editingExpense) {
                await updateExpense(editingExpense._id, data);
                showToast('Financial record updated');
            } else {
                await createExpense(data);
                showToast('Expense recorded successfully');
            }
            fetchExpenses();
            setFormOpen(false);
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this financial record?')) {
            try {
                await deleteExpense(id);
                showToast('Record removed');
                fetchExpenses();
            } catch (err) {
                showToast(err.message, 'error');
            }
        }
    };

    const columns = [
        {
            key: 'trip',
            label: 'Trip ID',
            render: (row) => <span className="font-mono text-blue-400 text-[10px] font-bold">{row.trip?.tripId}</span>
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
            key: 'driver',
            label: 'Driver',
            render: (row) => <span className="text-slate-300 text-xs">{row.driver?.fullName}</span>
        },
        {
            key: 'distance',
            label: 'Dist. (km)',
            render: (row) => <span className="text-slate-400 text-xs">{row.distance}</span>
        },
        {
            key: 'fuelCost',
            label: 'Fuel Cost',
            render: (row) => (
                <span className="text-blue-400 font-bold text-xs flex items-center gap-0.5">
                    ₹{row.fuelCost.toLocaleString()}
                </span>
            )
        },
        {
            key: 'totalExpense',
            label: 'Total Cost',
            render: (row) => (
                <span className="text-white font-bold text-xs flex items-center gap-0.5">
                    <IndianRupee size={10} className="text-emerald-500" />
                    {row.totalExpense.toLocaleString()}
                </span>
            )
        },
        {
            key: 'status',
            label: 'Status',
            render: (row) => {
                const styles = {
                    Recorded: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
                    Verified: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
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
                            <button onClick={() => { setEditingExpense(row); setFormOpen(true); }} className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors">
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

    return (
        <div className="animate-fade-in px-4 lg:px-0 pb-20">
            {/* Tactical Header */}
            <div className="mb-10">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">
                                Financial Oversight Floor
                            </span>
                            <div className="flex items-center gap-1.5 px-3 py-1 bg-white/[0.04] border border-white/5 rounded-full">
                                <Activity size={10} className="text-emerald-400" />
                                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Auditing Live</span>
                            </div>
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3 leading-none">
                            Expense & Fuel
                        </h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium italic">Monitor operational spending, fuel efficiency, and fiscal compliance.</p>
                    </div>

                    {canEdit && (
                        <button
                            onClick={() => { setEditingExpense(null); setFormOpen(true); }}
                            className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(37,99,235,0.2)] active:scale-95"
                        >
                            <Plus size={20} />
                            Log Financials
                        </button>
                    )}
                </div>

                {/* KPI Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                            placeholder="Audit by asset, driver or trip..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white font-bold placeholder:text-slate-600 focus:outline-none focus:border-blue-500/30 focus:bg-white/[0.08] transition-all"
                        />
                    </div>

                    {/* 2. Tactical Refinement (Secondary Actions) */}
                    <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                        <TacticalDropdown
                            icon={ArrowUpRight}
                            options={STATUS_OPTIONS}
                            value={statusFilter}
                            defaultVal="All"
                            heading="Audit Status"
                            onChange={(v) => setStatusFilter(v)}
                        />
                    </div>

                    {/* 3. Telemetry & Cleanup */}
                    <div className="flex items-center gap-2.5 ml-auto pl-4 border-l border-white/5">
                        <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border border-white/5 rounded-2xl whitespace-nowrap">
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Audit Trails</span>
                            <span className="text-xs font-black text-blue-400 leading-none">{filteredExpenses.length}</span>
                        </div>

                        {(searchTerm || statusFilter !== 'All') && (
                            <button
                                onClick={() => { setSearchTerm(''); setStatusFilter('All'); }}
                                className="p-3 bg-rose-500/10 text-rose-400 rounded-2xl hover:bg-rose-500/20 transition-all active:scale-95 flex items-center justify-center"
                                title="Reset Investigation"
                            >
                                <X size={16} />
                            </button>
                        )}
                    </div>
                </div>

                <DataTable
                    columns={columns}
                    data={filteredExpenses}
                    loading={loading}
                />
            </div>

            {/* Empty State */}
            {!loading && filteredExpenses.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 animate-fade-in">
                    <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mb-6 border border-white/5 shadow-xl shadow-black/20">
                        <ShieldAlert size={36} className="text-slate-700" />
                    </div>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[11px]">No financial anomalies found</p>
                    <p className="text-slate-600 text-[10px] mt-2 font-medium">Try clearing your audit filters or search query</p>
                </div>
            )}

            <ExpenseForm
                isOpen={formOpen}
                onClose={() => setFormOpen(false)}
                onSubmit={handleSubmit}
                initialData={editingExpense}
                trips={trips}
            />
        </div>
    );
};

export default ExpensePage;
