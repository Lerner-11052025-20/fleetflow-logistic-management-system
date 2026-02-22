import { useState, useEffect, useMemo } from 'react';
import {
    Truck,
    Wrench,
    Activity,
    Package,
    Plus,
    AlertCircle,
    Terminal,
    Target,
    Zap,
    Signal,
    ChevronRight,
    Search,
    Filter
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useAnalytics } from '../../hooks/useAnalytics';
import { useVehicles } from '../../hooks/useVehicles';
import { ROLES } from '../../utils/constants';
import KPICard from '../common/KPICard';
import FleetFilters from './FleetFilters';
import DataTable from '../common/DataTable';
import StatusPill from '../common/StatusPill';

const CommandCenter = () => {
    const { user } = useAuth();
    const { stats, loading: statsLoading, fetchStats } = useAnalytics();
    const { vehicles, loading: vehiclesLoading, fetchVehicles } = useVehicles();

    const [filters, setFilters] = useState({
        vehicleType: 'All Types',
        status: 'All Status',
        region: 'All Regions',
        sortBy: 'default',
        searchQuery: ''
    });

    // Initial Data Fetch
    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    useEffect(() => {
        fetchVehicles({
            type: filters.vehicleType === 'All Types' ? '' : filters.vehicleType,
            status: filters.status === 'All Status' ? '' : filters.status
        });
    }, [fetchVehicles, filters]);

    const kpis = useMemo(() => [
        { label: 'Active Fleet', value: stats?.activeFleet || 0, icon: Truck, trendValue: 'Live', color: 'from-blue-500 to-indigo-600' },
        { label: 'Maintenance Alerts', value: stats?.maintenanceAlerts || 0, icon: Wrench, trend: 'up', trendValue: 'Shop', color: 'from-rose-500 to-orange-600' },
        { label: 'Utilization Rate', value: stats?.utilizationRate || 0, suffix: '%', icon: Activity, trend: 'up', trendValue: 'Elite', color: 'from-emerald-500 to-teal-600' },
        { label: 'Pending Cargo', value: stats?.pendingCargo || 0, icon: Package, trend: 'up', trendValue: 'Units', color: 'from-amber-500 to-yellow-600' },
    ], [stats]);

    // Client-side search and sort
    const filteredVehicles = useMemo(() => {
        let list = [...vehicles];

        // Apply search filter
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
    }, [vehicles, filters.sortBy, filters.searchQuery]);

    const columns = useMemo(() => [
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
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{row.vehicleType}</span>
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
            key: 'maxCapacity',
            label: 'Load (kg)',
            render: (row) => (
                <div className="flex flex-col">
                    <span className="text-white font-black text-sm tabular-nums">
                        {(row.payloadCapacity || row.maxCapacity)?.toLocaleString() || '0'}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest text-left">Load</span>
                </div>
            )
        }
    ], []);

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="animate-fade-in space-y-8 pb-10">
            {/* ── Command Header ── */}
            <div className="relative group overflow-hidden rounded-[2.5rem] p-8 bg-[#1e293b] border border-white/10 shadow-xl">
                <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                    <div className="space-y-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                            <Signal size={12} className="text-blue-400" />
                            <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.2em]">Operational Status: Active</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-tight">
                            Common <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Command Center</span>
                        </h1>
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                            <p className="text-slate-400 text-sm font-medium">
                                Intelligence Hub connected for <span className="text-blue-400 font-black capitalize">{user?.role?.replace('_', ' ')}</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3 self-end lg:self-center">
                        <button className="inline-flex items-center gap-2.5 bg-white/5 hover:bg-white/10 text-white font-bold px-6 py-3 rounded-2xl border border-white/10 transition-all active:scale-95 group">
                            <Terminal size={18} className="text-slate-400 group-hover:text-white" />
                            System Logs
                        </button>
                        <button className="inline-flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-7 py-3 rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-95 group">
                            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                            Deploy Asset
                        </button>
                    </div>
                </div>
            </div>

            {/* ── KPI Grid ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpis.map((kpi, idx) => (
                    <div key={kpi.label}>
                        <KPICard {...kpi} loading={statsLoading} />
                    </div>
                ))}
            </div>

            {/* ── Main Operations Floor ── */}
            <div className="space-y-8">
                {/* Fleet Grid Section - Now Full Width */}
                <div className="space-y-6">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-6 px-2">
                        <div className="w-full">
                            <FleetFilters
                                filters={filters}
                                onFilterChange={handleFilterChange}
                                assetCount={filteredVehicles.length}
                            />
                        </div>
                    </div>

                    <div className="rounded-[2.5rem] border border-white/5 bg-[#1e293b] overflow-hidden shadow-xl">
                        <div className="p-1">
                            <DataTable
                                columns={columns}
                                data={filteredVehicles}
                                loading={vehiclesLoading}
                                onRowClick={(row) => console.log('Asset analysis launched:', row)}
                                emptyMessage="No active assets detected in this sector."
                                exportFileName="fleet-manifest"
                            />
                        </div>
                        {filteredVehicles.length > 0 && (
                            <div className="p-6 border-t border-white/5 bg-white/[0.01] flex justify-between items-center">
                                <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Showing {filteredVehicles.length} Active Modules</span>
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                        <span className="text-[9px] text-emerald-500/80 font-black uppercase tracking-widest">Real-time Feed Active</span>
                                    </div>
                                    <button
                                        onClick={() => {
                                            if (!vehicles.length) return;
                                            const headers = ['License Plate', 'Vehicle', 'Type', 'Status', 'Load (kg)', 'Added'];
                                            const csvContent = [
                                                headers.join(','),
                                                ...vehicles.map(v => [
                                                    v.licensePlate,
                                                    v.modelName,
                                                    v.vehicleType,
                                                    v.status,
                                                    v.maxCapacity,
                                                    new Date(v.createdAt).toLocaleDateString()
                                                ].join(','))
                                            ].join('\n');

                                            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                                            const link = document.createElement('a');
                                            const url = URL.createObjectURL(blob);
                                            link.setAttribute('href', url);
                                            link.setAttribute('download', `fleet_manifest_${new Date().toISOString().split('T')[0]}.csv`);
                                            link.style.visibility = 'hidden';
                                            document.body.appendChild(link);
                                            link.click();
                                            document.body.removeChild(link);
                                        }}
                                        className="text-blue-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 hover:text-blue-300 transition-colors cursor-pointer"
                                    >
                                        Export Manifest <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Tactical Intelligence Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Load Profile Hub */}
                    <div className="lg:col-span-7">
                        <div className="p-8 rounded-[2.5rem] bg-[#1e293b] border border-white/5 relative overflow-hidden h-full shadow-xl">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-sm font-black text-white flex items-center gap-3">
                                    <Target size={18} className="text-indigo-400" />
                                    <span className="tracking-tight uppercase">FLEET LOAD PROFILE</span>
                                </h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <AvailabilityBar
                                    label="Active Assets"
                                    total={stats?.totalActiveAssets || 100}
                                    active={stats?.activeFleet || 0}
                                    color="bg-blue-500"
                                />
                                <AvailabilityBar
                                    label="Service Buffer"
                                    total={stats?.totalActiveAssets || 100}
                                    active={stats?.maintenanceAlerts || 0}
                                    color="bg-rose-500"
                                />
                                <AvailabilityBar
                                    label="Resource Buffer"
                                    total={100}
                                    active={75}
                                    color="bg-indigo-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Mission Log Center */}
                    <div className="lg:col-span-5">
                        <div className="p-6 rounded-[2.5rem] bg-[#1e293b] border border-white/5 border-dashed relative overflow-hidden h-full min-h-[160px] flex items-center justify-center shadow-xl">
                            <div className="flex flex-col items-center justify-center gap-4 text-center">
                                <div className="w-12 h-12 rounded-2xl bg-white/[0.03] flex items-center justify-center border border-white/5">
                                    <Zap size={20} className="text-slate-600" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] text-slate-300 font-bold uppercase tracking-[0.25em]">Awaiting Command Feed</p>
                                    <span className="text-[9px] text-slate-400 font-medium block">Syncing mission updates with role credentials...</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AvailabilityBar = ({ label, total, active, color }) => (
    <div className="group/bar">
        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2.5">
            <span className="text-slate-300 group-hover/bar:text-white transition-colors">{label}</span>
            <span className="text-white bg-white/5 px-2 py-0.5 rounded-md border border-white/5">{active}% <span className="text-slate-400 font-bold">/</span> {total}</span>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div
                className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`}
                style={{ width: `${total ? (active / total) * 100 : 0}%` }}
            />
        </div>
    </div>
);

export default CommandCenter;
