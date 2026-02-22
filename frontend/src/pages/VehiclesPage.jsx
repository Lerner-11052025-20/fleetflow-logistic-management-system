import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Truck, Plus, Edit2, Trash2, Eye, Activity, Database } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useVehicles } from '../hooks/useVehicles';
import { ROLES } from '../utils/constants';
import DataTable from '../components/common/DataTable';
import StatusPill from '../components/common/StatusPill';
import FleetFilters from '../components/dashboard/FleetFilters';
import VehicleForm from '../components/vehicles/VehicleForm';
import KPICard from '../components/common/KPICard';
import { useToast } from '../context/ToastContext';

const VehiclesPage = () => {
    const { user } = useAuth();
    const { vehicles, loading, fetchVehicles, addVehicle, editVehicle, removeVehicle } = useVehicles();

    const [filters, setFilters] = useState({
        vehicleType: 'All Types',
        status: 'All Status',
        region: 'All Regions',
        sortBy: 'default',
        searchQuery: ''
    });

    const [formOpen, setFormOpen] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);

    const canEdit = user?.role === ROLES.ADMIN || user?.role === ROLES.FLEET_MANAGER;
    const isDispatcher = user?.role === ROLES.DISPATCHER;

    const { showToast } = useToast();

    const refreshData = useCallback(() => {
        fetchVehicles({
            search: filters.searchQuery,
            type: filters.vehicleType === 'All Types' ? '' : filters.vehicleType,
            status: filters.status === 'All Status' ? '' : filters.status,
            region: filters.region === 'All Regions' ? '' : filters.region
        });
    }, [filters, fetchVehicles]);

    useEffect(() => {
        refreshData();
    }, [refreshData]);

    const stats = useMemo(() => {
        const total = vehicles.length;
        const active = vehicles.filter(v =>
            v.status?.toLowerCase() === 'active' ||
            v.status?.toLowerCase() === 'available' ||
            v.status?.toLowerCase() === 'on trip'
        ).length;

        // Fix NaN: Use payloadCapacity or maxCapacity and ensure it's numeric. 
        const totalPayloadKg = vehicles.reduce((acc, v) => acc + (Number(v.payloadCapacity || v.maxCapacity) || 0), 0);
        const totalTons = totalPayloadKg / 1000;

        return [
            { label: 'Managed Assets', value: total, icon: Database, color: 'from-blue-500 to-indigo-600', trend: 'up', trendValue: 'Live' },
            { label: 'Active Service', value: active, icon: Activity, color: 'from-emerald-500 to-teal-600', trend: 'up', trendValue: 'Ready' },
            { label: 'Payload Capacity', value: totalTons, suffix: 't', icon: Truck, color: 'from-amber-500 to-orange-600', trend: 'up', trendValue: 'Fleet' },
        ];
    }, [vehicles]);

    const handleFilterChange = (key, val) => {
        setFilters(prev => ({ ...prev, [key]: val }));
    };

    const filteredVehicles = useMemo(() => {
        let list = [...vehicles];

        // Client-side quick filter for search
        if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            list = list.filter(v =>
                v.licensePlate?.toLowerCase().includes(query) ||
                v.modelName?.toLowerCase().includes(query)
            );
        }

        // Apply sort
        switch (filters.sortBy) {
            case 'az':
                list.sort((a, b) => (a.licensePlate || '').localeCompare(b.licensePlate || ''));
                break;
            case 'za':
                list.sort((a, b) => (b.licensePlate || '').localeCompare(a.licensePlate || ''));
                break;
            case 'newest':
                list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'oldest':
                list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            default:
                break;
        }

        return list;
    }, [vehicles, filters]);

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
            setFormOpen(false);
        } catch (err) {
            throw err;
        }
    };

    return (
        <div className="animate-fade-in relative min-h-screen pb-20">
            {/* Tactical Header */}
            <div className="mb-10">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">
                                Asset Management Floor
                            </span>
                            {isDispatcher && <span className="px-3 py-1 rounded-full bg-slate-800 border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">View Only</span>}
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tighter flex items-center gap-3 leading-none">
                            Physical Assets
                        </h1>
                        <p className="text-slate-500 mt-2 text-sm font-medium">Real-time command of the global fleet inventory and logistics capacity.</p>
                    </div>

                    {canEdit && (
                        <button
                            onClick={() => { setEditingVehicle(null); setFormOpen(true); }}
                            className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest flex items-center gap-3 transition-all shadow-[0_0_30px_rgba(37,99,235,0.2)] active:scale-95"
                        >
                            <Plus size={20} />
                            Register Asset
                        </button>
                    )}
                </div>

                {/* KPI Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, i) => (
                        <KPICard key={i} {...stat} loading={loading} />
                    ))}
                </div>
            </div>

            {/* Redesigned Management Strip */}
            <div className="mb-8">
                <FleetFilters
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    assetCount={filteredVehicles.length}
                />
            </div>

            {/* Main Data Floor */}
            <div className="bg-[#111827]/30 border border-white/5 rounded-[2.5rem] overflow-visible shadow-2xl backdrop-blur-sm">
                <DataTable
                    columns={[
                        {
                            key: 'licensePlate',
                            label: 'License Plate',
                            render: (row) => <span className="text-white font-black tracking-tight text-sm uppercase">{row.licensePlate}</span>
                        },
                        {
                            key: 'modelName',
                            label: 'Vehicle',
                            render: (row) => (
                                <div className="flex flex-col">
                                    <span className="text-slate-200 font-bold text-sm tracking-tight">{row.modelName}</span>
                                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{row.year} Model</span>
                                </div>
                            )
                        },
                        {
                            key: 'vehicleType',
                            label: 'Type',
                            render: (row) => <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">{row.vehicleType}</span>
                        },
                        {
                            key: 'status',
                            label: 'Status',
                            render: (row) => <StatusPill status={row.status} />
                        },
                        {
                            key: 'payloadCapacity',
                            label: 'Load (kg)',
                            render: (row) => (
                                <div className="flex flex-col">
                                    <span className="text-white font-black text-sm tabular-nums">
                                        {(row.payloadCapacity || row.maxCapacity)?.toLocaleString() || '0'}
                                    </span>
                                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest text-left">Load</span>
                                </div>
                            )
                        },
                        {
                            key: 'createdAt',
                            label: 'Added',
                            render: (row) => <span className="text-slate-400 font-mono text-xs">{new Date(row.createdAt).toLocaleDateString()}</span>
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
                                                className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all active:scale-95"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleDelete(row._id); }}
                                                className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all active:scale-95"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </>
                                    ) : (
                                        <button className="p-2 text-slate-600 hover:bg-white/5 rounded-xl transition-all cursor-default text-[10px] font-bold uppercase tracking-widest">
                                            Telemetry
                                        </button>
                                    )}
                                </div>
                            )
                        }
                    ]}
                    data={filteredVehicles}
                    loading={loading}
                    onRowClick={(row) => {
                        if (canEdit) {
                            setEditingVehicle(row);
                            setFormOpen(true);
                        }
                    }}
                />
            </div>

            {!loading && filteredVehicles.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 animate-fade-in">
                    <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mb-6 border border-white/5 shadow-xl shadow-black/20">
                        <Truck size={36} className="text-slate-700" />
                    </div>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[11px]">Zero operational assets in sector</p>
                    <p className="text-slate-600 text-[10px] mt-2 font-medium">Try adjusting your tactical search query or active filters</p>
                    {canEdit && (
                        <button
                            onClick={() => setFormOpen(true)}
                            className="mt-8 px-6 py-2.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-[10px] text-blue-400 font-black uppercase tracking-widest hover:bg-blue-500/20 transition-all active:scale-95"
                        >
                            Initiate Asset Registration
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
