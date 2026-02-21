import { useState, useEffect, useMemo } from 'react';
import {
    Fuel, Search, Filter, Plus, Calendar,
    AlertCircle, CheckCircle2, Trash2, Edit2,
    Truck, DollarSign, Wallet, ArrowUpRight,
    TrendingUp, ShieldAlert, Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useExpenses } from '../hooks/useExpenses';
import { useTrips } from '../hooks/useTrips';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import ExpenseForm from '../components/expenses/ExpenseForm';

const ExpensePage = () => {
    const { user } = useAuth();
    const { expenses, loading, fetchExpenses, createExpense, updateExpense, deleteExpense } = useExpenses();
    const { trips, fetchTrips } = useTrips();

    const [formOpen, setFormOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const handler = setTimeout(() => setDebouncedSearch(searchTerm), 300);
        return () => clearTimeout(handler);
    }, [searchTerm]);

    const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.FINANCIAL_ANALYST;
    const isRestricted = user?.role === ROLES.SAFETY_OFFICER;

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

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
                    ${row.fuelCost.toLocaleString()}
                </span>
            )
        },
        {
            key: 'totalExpense',
            label: 'Total Cost',
            render: (row) => (
                <span className="text-white font-bold text-xs flex items-center gap-0.5">
                    <DollarSign size={10} className="text-emerald-500" />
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

    if (isRestricted) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-20 h-20 rounded-3xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-6">
                    <ShieldAlert size={40} className="text-rose-500" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
                <p className="text-slate-400 max-w-sm">Safety Officers do not have access to financial records.</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                        Expense & Fuel Logging
                        <div className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                            <DollarSign size={12} className="text-emerald-500" />
                        </div>
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Monitor operational spending and fuel efficiency.</p>
                </div>

                {canEdit && (
                    <button
                        onClick={() => { setEditingExpense(null); setFormOpen(true); }}
                        className="btn-primary px-6 py-3 rounded-2xl text-white font-bold flex items-center gap-2 shadow-xl shadow-blue-500/20"
                    >
                        <Plus size={20} />
                        Add Expense Record
                    </button>
                )}
            </div>

            {/* Financial Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="glass-card p-5 rounded-3xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                        <Wallet size={20} className="text-blue-500" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Ops Cost</p>
                        <p className="text-xl font-bold text-white">${totals.total.toLocaleString()}</p>
                    </div>
                </div>
                <div className="glass-card p-5 rounded-3xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                        <Fuel size={20} className="text-emerald-500" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Fuel Spending</p>
                        <p className="text-xl font-bold text-white">${totals.fuel.toLocaleString()}</p>
                    </div>
                </div>
                <div className="glass-card p-5 rounded-3xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center border border-amber-500/20">
                        <TrendingUp size={20} className="text-amber-500" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Fleet Distance</p>
                        <p className="text-xl font-bold text-white">{totals.distance.toLocaleString()} km</p>
                    </div>
                </div>
                <div className="glass-card p-5 rounded-3xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center border border-purple-500/20">
                        <ArrowUpRight size={20} className="text-purple-500" />
                    </div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Cost/KM</p>
                        <p className="text-xl font-bold text-white">
                            ${totals.distance > 0 ? (totals.total / totals.distance).toFixed(2) : '0.00'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                <div className="relative w-full md:max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search Trip ID, Vehicle or Driver..."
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
                        <option value="Recorded">Recorded</option>
                        <option value="Verified">Verified</option>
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
                data={filteredExpenses}
                loading={loading}
            />

            {/* Empty State */}
            {!loading && filteredExpenses.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 bg-white/[0.01] rounded-[2.5rem] border border-white/5 border-dashed mt-8">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                        <AlertCircle size={32} className="text-slate-600" />
                    </div>
                    <p className="text-slate-400 font-medium">No expense records found.</p>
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
