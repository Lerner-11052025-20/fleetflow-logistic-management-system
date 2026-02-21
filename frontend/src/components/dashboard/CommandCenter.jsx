import { useState, useEffect } from 'react';
import {
    Truck,
    Wrench,
    Activity,
    Package,
    Plus,
    AlertCircle,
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
        region: 'All Regions'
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

    const kpis = [
        { label: 'Active Fleet', value: stats?.activeFleet || 0, icon: Truck, trend: 'up', trendValue: 'Live', color: 'from-blue-500 to-indigo-600' },
        { label: 'Maintenance Alerts', value: stats?.maintenanceAlerts || 0, icon: Wrench, trend: 'down', trendValue: 'Shop', color: 'from-rose-500 to-orange-600' },
        { label: 'Utilization Rate', value: stats?.utilizationRate || 0, icon: Activity, trend: 'up', trendValue: '%', color: 'from-emerald-500 to-teal-600' },
        { label: 'Pending Cargo', value: stats?.pendingCargo || 0, icon: Package, trend: 'up', trendValue: 'Units', color: 'from-amber-500 to-yellow-600' },
    ];

    const columns = [
        { key: 'licensePlate', label: 'License Plate' },
        { key: 'modelName', label: 'Vehicle' },
        { key: 'vehicleType', label: 'Type' },
        {
            key: 'status',
            label: 'Status',
            render: (row) => <StatusPill status={row.status} />
        },
        { key: 'maxCapacity', label: 'Load (kg)', render: (row) => row.maxCapacity },
        { key: 'createdAt', label: 'Added', render: (row) => new Date(row.createdAt).toLocaleDateString() },
    ];

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="animate-fade-in px-4 lg:px-0">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Command Center</h1>
                    <p className="text-slate-400 mt-1 text-sm">Real-time operational overview for <span className="text-blue-400 font-medium capitalize">{user?.role?.replace('_', ' ')}</span></p>
                </div>
            </div>

            {/* KPI Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                {kpis.map((kpi, idx) => (
                    <KPICard key={kpi.label} {...kpi} delay={idx * 100} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <Activity size={20} className="text-blue-500" />
                            Live Operations
                        </h2>
                        <FleetFilters filters={filters} onFilterChange={handleFilterChange} />
                    </div>

                    <DataTable
                        columns={columns}
                        data={vehicles}
                        loading={vehiclesLoading}
                        onRowClick={(row) => console.log('Row clicked:', row)}
                    />
                </div>

                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-2">
                        <AlertCircle size={20} className="text-blue-500" />
                        Critical Focus
                    </h2>

                    <div className="space-y-4">
                        {/* Real-time Availability Bar Widget */}
                        <div className="glass-card p-6 rounded-[2rem]">
                            <h3 className="text-sm font-bold text-white mb-4 flex items-center justify-between">
                                <span>Fleet Load Profile</span>
                                <Truck size={14} className="text-slate-500" />
                            </h3>
                            <div className="space-y-4">
                                <AvailabilityBar label="Active Assets" total={stats?.totalActiveAssets || 0} active={stats?.activeFleet || 0} color="bg-blue-500" />
                                <AvailabilityBar label="Service Buffer" total={stats?.totalActiveAssets || 0} active={stats?.maintenanceAlerts || 0} color="bg-rose-500" />
                            </div>
                        </div>

                        {/* Role Widgets remain as visual place holders for logic yet to come */}
                        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 border-dashed">
                            <p className="text-[10px] text-slate-500 uppercase text-center py-4 tracking-widest">Awaiting Module Implementation</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AvailabilityBar = ({ label, total, active, color }) => (
    <div>
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-1.5">
            <span className="text-slate-400">{label}</span>
            <span className="text-slate-200">{active}/{total}</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div
                className={`h-full ${color} rounded-full transition-all duration-1000`}
                style={{ width: `${total ? (active / total) * 100 : 0}%` }}
            ></div>
        </div>
    </div>
);

export default CommandCenter;
