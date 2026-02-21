import { useEffect, useMemo } from 'react';
import {
    TrendingUp, DollarSign, Fuel, Activity,
    ArrowUpRight, ArrowDownRight, Download,
    FileText, Calendar, Filter, RefreshCw
} from 'lucide-react';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useAnalytics } from '../hooks/useAnalytics';
import { ROLES } from '../utils/constants';

const AnalyticsPage = () => {
    const { user } = useAuth();
    const { data, loading, fetchAnalytics } = useAnalytics();

    const isAdmin = user?.role === ROLES.ADMIN || user?.role === ROLES.FINANCIAL_ANALYST;
    const isDispatcher = user?.role === ROLES.DISPATCHER;

    useEffect(() => {
        fetchAnalytics();
    }, [fetchAnalytics]);

    const kpis = useMemo(() => {
        if (!data) return [];
        const items = [
            {
                label: 'Asset Utilization',
                value: `${data.operational.utilizationRate}%`,
                icon: Activity,
                color: 'text-blue-500',
                bg: 'bg-blue-500/10'
            }
        ];

        if (!isDispatcher) {
            items.push(
                {
                    label: 'Net Profit',
                    value: `$${(data.financial?.netProfit || 0).toLocaleString()}`,
                    trend: `${data.financial?.roi || 0}%`,
                    trendUp: (data.financial?.roi || 0) >= 0,
                    icon: TrendingUp,
                    color: 'text-emerald-500',
                    bg: 'bg-emerald-500/10'
                },
                {
                    label: 'Monthly Fuel Cost',
                    value: `$${(data.financial?.monthlyFuelCost || 0).toLocaleString()}`,
                    trend: 'Fuel',
                    trendUp: true,
                    icon: Fuel,
                    color: 'text-amber-500',
                    bg: 'bg-amber-500/10'
                },
                {
                    label: 'Total Ops Cost',
                    value: `$${(data.financial?.totalOpsCost || 0).toLocaleString()}`,
                    trend: 'Operational',
                    trendUp: false,
                    icon: DollarSign,
                    color: 'text-rose-500',
                    bg: 'bg-rose-500/10'
                }
            );
        }

        return items;
    }, [data, isDispatcher]);

    const exportCSV = () => {
        if (!data?.reports?.monthlySummary) return;
        const headers = ['Month', 'Fuel Cost', 'Misc Expense'];
        const rows = data.reports.monthlySummary.map(m => [
            m._id, m.fuelCost, m.misc
        ]);

        let csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `FleetFlow_Financial_Report_${new Date().toLocaleDateString()}.csv`);
        document.body.appendChild(link);
        link.click();
    };

    if (loading && !data) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
                <RefreshCw size={40} className="text-blue-500 animate-spin mb-4" />
                <p className="text-slate-400 font-medium">Crunching fleet data...</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                        Operational Analytics
                        <div className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                            <TrendingUp size={12} className="text-blue-500" />
                        </div>
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Real-time business intelligence and financial performance.</p>
                </div>

                {isAdmin && (
                    <div className="flex items-center gap-2">
                        <button
                            onClick={exportCSV}
                            className="btn-glass px-4 py-2 rounded-xl text-white text-sm font-bold flex items-center gap-2"
                        >
                            <Download size={16} />
                            Export CSV
                        </button>
                    </div>
                )}
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map((kpi, i) => (
                    <div key={i} className="glass-card p-6 rounded-3xl group hover:border-white/10 transition-all duration-300">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-12 h-12 ${kpi.bg} rounded-2xl flex items-center justify-center border border-white/5`}>
                                <kpi.icon size={24} className={kpi.color} />
                            </div>
                            {kpi.trend && (
                                <span className={`text-[10px] font-bold flex items-center gap-0.5 px-1.5 py-0.5 rounded-full ${kpi.trendUp ? 'text-emerald-500 bg-emerald-500/5' : 'text-rose-500 bg-rose-500/5'
                                    }`}>
                                    {kpi.trendUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                                    {kpi.trend}
                                </span>
                            )}
                        </div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{kpi.label}</p>
                        <h3 className="text-2xl font-bold text-white mt-1">{kpi.value}</h3>
                    </div>
                ))}
            </div>

            {!isDispatcher && data?.charts && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Fuel Efficiency Trend */}
                    <div className="glass-card p-6 rounded-[2.5rem] border border-white/5">
                        <div className="flex items-center justify-between mb-8 px-2">
                            <div>
                                <h3 className="text-lg font-bold text-white tracking-tight">Fuel Efficiency Trend</h3>
                                <p className="text-xs text-slate-500">Fleet average km per liter over months</p>
                            </div>
                            <div className="p-2 bg-blue-500/10 rounded-xl">
                                <Fuel size={16} className="text-blue-500" />
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={data.charts.efficiencyTrend}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                    <XAxis
                                        dataKey="_id"
                                        stroke="#64748b"
                                        fontSize={10}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(val) => `Month ${val}`}
                                    />
                                    <YAxis
                                        stroke="#64748b"
                                        fontSize={10}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                        itemStyle={{ fontSize: '12px' }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="avgEfficiency"
                                        stroke="#3b82f6"
                                        strokeWidth={3}
                                        dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                                        activeDot={{ r: 6, strokeWidth: 0 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Top Costliest Vehicles */}
                    <div className="glass-card p-6 rounded-[2.5rem] border border-white/5">
                        <div className="flex items-center justify-between mb-8 px-2">
                            <div>
                                <h3 className="text-lg font-bold text-white tracking-tight">Top Asset Cost Analysis</h3>
                                <p className="text-xs text-slate-500">Highest operational spending per vehicle</p>
                            </div>
                            <div className="p-2 bg-rose-500/10 rounded-xl">
                                <DollarSign size={16} className="text-rose-500" />
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data.charts.costliestVehicles}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                    <XAxis dataKey="licensePlate" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px' }}
                                        itemStyle={{ fontSize: '12px' }}
                                    />
                                    <Bar dataKey="totalOperationalCost" fill="#f43f5e" radius={[6, 6, 0, 0]} barSize={30} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            )}

            {/* Monthly Financial Summary Table */}
            {!isDispatcher && data?.reports && (
                <div className="glass-card rounded-[2.5rem] overflow-hidden border border-white/5">
                    <div className="p-8 border-b border-white/5 flex items-center justify-between">
                        <div>
                            <h3 className="text-xl font-bold text-white tracking-tight">Monthly Financial Performance</h3>
                            <p className="text-sm text-slate-500">Summary of revenue and expenses per operating month.</p>
                        </div>
                        <Calendar size={20} className="text-slate-600" />
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/[0.02]">
                                    <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5">Month</th>
                                    <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5">Fuel Cost</th>
                                    <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5">Misc Costs</th>
                                    <th className="p-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5 text-right">Operational Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {data.reports.monthlySummary.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-white/[0.01] transition-colors group">
                                        <td className="p-6">
                                            <span className="text-white font-bold text-sm">Month {row._id}</span>
                                        </td>
                                        <td className="p-6">
                                            <span className="text-amber-500 font-bold text-sm select-none">${row.fuelCost.toLocaleString()}</span>
                                        </td>
                                        <td className="p-6">
                                            <span className="text-slate-400 text-sm select-none">${row.misc.toLocaleString()}</span>
                                        </td>
                                        <td className="p-6 text-right">
                                            <span className="px-4 py-2 bg-rose-500/10 text-rose-500 rounded-xl text-xs font-bold border border-rose-500/10">
                                                -${(row.fuelCost + row.misc).toLocaleString()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnalyticsPage;
