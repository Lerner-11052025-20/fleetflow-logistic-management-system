import { useState, useEffect, useCallback } from 'react';
import { Truck, Plus, Search, Edit2, Trash2, Eye, ShieldAlert, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useVehicles } from '../hooks/useVehicles';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import StatusPill from '../components/common/StatusPill';
import FleetFilters from '../components/dashboard/FleetFilters';
import VehicleForm from '../components/vehicles/VehicleForm';

const VehiclesPage = () => {
    const { user } = useAuth();
    const { vehicles, loading, fetchVehicles, addVehicle, editVehicle, removeVehicle } = useVehicles();

    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        vehicleType: 'All Types',
        status: 'All Status',
        region: 'All Regions'
    });

    const [formOpen, setFormOpen] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [toast, setToast] = useState(null);

    const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.FLEET_MANAGER;
    const isDispatcher = user?.role === ROLES.DISPATCHER;
    const isRestricted = user?.role === ROLES.SAFETY_OFFICER || user?.role === ROLES.FINANCIAL_ANALYST;

    const showToast = useCallback((msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    }, []);

    const refreshData = useCallback(() => {
        if (!isRestricted) {
            fetchVehicles({
                search: searchTerm,
                type: filters.vehicleType === 'All Types' ? '' : filters.vehicleType,
                status: filters.status === 'All Status' ? '' : filters.status
            });
        }
    }, [searchTerm, filters, fetchVehicles, isRestricted]);

    useEffect(() => {
        refreshData();
    }, [refreshData]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this vehicle from the registry?')) {
            try {
                await removeVehicle(id);
                showToast('Vehicle removed successfully');
                refreshData();
            } catch (err) {
                showToast(err.message, 'error');
            }
        }
    };

    const handleFormSubmit = async (data) => {
        try {
            if (editingVehicle) {
                await editVehicle(editingVehicle._id, data);
                showToast('Vehicle updated successfully');
            } else {
                await addVehicle(data);
                showToast('Vehicle added successfully');
            }
            refreshData();
        } catch (err) {
            throw err; // Form component handles local error display
        }
    };

    if (isRestricted) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-20 h-20 rounded-3xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-6">
                    <ShieldAlert size={40} className="text-rose-500" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Access Restricted</h2>
                <p className="text-slate-400 max-w-sm">
                    Your role as a <span className="text-rose-400 font-bold capitalize">{user?.role?.replace('_', ' ')}</span> does not have permissions to access the Vehicle Registry.
                </p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in relative">
            {/* Toast Notification */}
            {toast && (
                <div className={`fixed top-24 right-8 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border backdrop-blur-md animate-fade-in-up ${toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                    }`}>
                    {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                    <span className="text-sm font-bold">{toast.msg}</span>
                </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                        Vehicle Registry
                        {isDispatcher && <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full border border-white/5 uppercase tracking-widest font-bold">View Only</span>}
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Manage physical assets with real-time backend synchronization.</p>
                </div>

                {canEdit && (
                    <button
                        onClick={() => { setEditingVehicle(null); setFormOpen(true); }}
                        className="btn-primary px-6 py-3 rounded-2xl text-white font-bold flex items-center gap-2 shadow-xl shadow-blue-500/20"
                    >
                        <Plus size={20} />
                        Add Vehicle
                    </button>
                )}
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                <div className="relative w-full md:max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search license plate or model..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-12 pr-4 py-3 rounded-2xl text-sm"
                    />
                </div>

                <FleetFilters
                    filters={filters}
                    onFilterChange={(key, val) => setFilters(p => ({ ...p, [key]: val }))}
                />
            </div>

            <DataTable
                columns={[
                    { key: 'licensePlate', label: 'License Plate' },
                    { key: 'modelName', label: 'Model' },
                    { key: 'vehicleType', label: 'Type' },
                    { key: 'maxCapacity', label: 'Load (kg)' },
                    { key: 'odometer', label: 'Odometer (km)', render: (row) => row.odometer?.toLocaleString() },
                    {
                        key: 'status',
                        label: 'Status',
                        render: (row) => <StatusPill status={row.status} />
                    },
                    {
                        key: 'actions',
                        label: 'Actions',
                        render: (row) => (
                            <div className="flex items-center gap-2">
                                {canEdit ? (
                                    <>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setEditingVehicle(row); setFormOpen(true); }}
                                            className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }}
                                            className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </>
                                ) : (
                                    <span className="text-slate-600"><Eye size={16} /></span>
                                )}
                            </div>
                        )
                    }
                ]}
                data={vehicles}
                loading={loading}
                onRowClick={(row) => {
                    if (canEdit) {
                        setEditingVehicle(row);
                        setFormOpen(true);
                    }
                }}
            />

            {/* Empty State Illustration */}
            {!loading && vehicles.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-4 border border-white/5">
                        <Truck size={32} className="text-slate-600" />
                    </div>
                    <p className="text-slate-400 font-medium">No vehicles found in registry.</p>
                    {canEdit && (
                        <button
                            onClick={() => setFormOpen(true)}
                            className="mt-4 text-sm text-blue-400 hover:text-blue-300 font-bold"
                        >
                            Add your first vehicle
                        </button>
                    )}
                </div>
            )}

            <VehicleForm
                isOpen={formOpen}
                onClose={() => setFormOpen(false)}
                initialData={editingVehicle}
                onSubmit={handleFormSubmit}
            />
        </div>
    );
};

export default VehiclesPage;
