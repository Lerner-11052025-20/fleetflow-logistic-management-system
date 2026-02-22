import { useEffect, useMemo, useState } from 'react';
import {
    TrendingUp, IndianRupee, Fuel, Activity,
    ArrowUpRight, ArrowDownRight, Download,
    FileText, Calendar, Filter, RefreshCw,
    Wallet, TrendingDown, Clock, ShieldCheck,
    BarChart2, Zap, Target, Truck
} from 'lucide-react';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
    Cell
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useAnalytics } from '../hooks/useAnalytics';
import { ROLES } from '../utils/constants';
import KPICard from '../components/common/KPICard';
import { useToast } from '../context/ToastContext';

/* ── Custom Tooltip ────────────────────────────────────────── */
const TacticalTooltip = ({ active, payload, label, prefix = '', suffix = '' }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-[#0f172a]/95 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl space-y-3 min-w-[140px]">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2">{label}</p>
                <div className="space-y-2">
                    {payload.map((entry, index) => (
                        <div key={index} className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.3)]" style={{ backgroundColor: entry.color }} />
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{entry.name}</span>
                            </div>
                            <span className="text-xs font-black text-white tabular-nums">
                                {prefix}{entry.value?.toLocaleString()}{suffix}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    return null;
};

const AnalyticsPage = () => {
    const { user } = useAuth();
    const { data, loading, isRefreshing, fetchAnalytics, latency } = useAnalytics();
    const { showToast } = useToast();
    const [lastUpdated, setLastUpdated] = useState(new Date());

    const isAdmin = user?.role === ROLES.ADMIN || user?.role === ROLES.FINANCIAL_ANALYST;
    const isDispatcher = user?.role === ROLES.DISPATCHER;

    // Initial fetch and dynamic polling
    useEffect(() => {
        fetchAnalytics().then(() => setLastUpdated(new Date()));
        const poll = setInterval(() => {
            fetchAnalytics(true).then(() => setLastUpdated(new Date()));
        }, 60000); // Background refresh every 60s
        return () => clearInterval(poll);
    }, [fetchAnalytics]);

    const stats = useMemo(() => {
        if (!data) return [];
        const base = [
            {
                label: 'Fleet Utilization',
                value: data.operational?.utilizationRate || 0,
                icon: Activity,
                color: 'from-blue-500 to-indigo-600',
                trend: (data.operational?.utilizationRate || 0) > 70 ? 'up' : 'down',
                trendValue: (data.operational?.utilizationRate || 0) > 85 ? 'Elite' : (data.operational?.utilizationRate || 0) > 50 ? 'Optimal' : 'Underutilized',
                suffix: '%'
            }
        ];

        if (!isDispatcher) {
            base.push(
                {
                    label: 'Safety Score (Fleet)',
                    value: data.intelligence?.safety?.globalScore || 0,
                    icon: ShieldCheck,
                    color: 'from-cyan-500 to-blue-600',
                    trend: 'up',
                    trendValue: `${data.intelligence?.safety?.completionRate || 0}% CMPL`,
                    suffix: '%'
                },
                {
                    label: 'Projected Maintenance',
                    value: data.intelligence?.maintenance?.projectedBurn || 0,
                    icon: Clock,
                    color: 'from-amber-500 to-amber-600',
                    trend: (data.intelligence?.maintenance?.backlogCount || 0) > 5 ? 'down' : 'up',
                    trendValue: `${data.intelligence?.maintenance?.backlogCount || 0} Tickets`,
                    prefix: '₹'
                },
                {
                    label: 'Current Net Margin',
                    value: data.financial?.netProfit || 0,
                    icon: Wallet,
                    color: 'from-emerald-500 to-teal-600',
                    trend: (data.financial?.netProfit || 0) >= 0 ? 'up' : 'down',
                    trendValue: `${data.financial?.roi || 0}% ROI`,
                    prefix: '₹'
                }
            );
        }
        return base;
    }, [data, isDispatcher]);

    const exportCSV = () => {
        if (!data?.reports?.monthlySummary) return;
        try {
            const headers = ['Month', 'Fuel Cost', 'Misc Expense', 'Total'];
            const rows = data.reports.monthlySummary.map(m => [
                `Month ${m._id}`, m.fuelCost, m.misc, m.fuelCost + m.misc
            ]);

            let csvContent = "data:text/csv;charset=utf-8,"
                + headers.join(",") + "\n"
                + rows.map(e => e.join(",")).join("\n");

            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", `FLEET_FLOW_REPORT_${Date.now()}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast('Analytics report exported successfully');
        } catch (err) {
            showToast('Failed to export report', 'error');
        }
    };

    return (
        <div className="animate-fade-in relative pb-20 space-y-12">
            {/* Background Atmosphere */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
                <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/10 blur-[100px] rounded-full" />
            </div>

            {/* ── Page Header ── */}
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                        <Zap size={12} className="text-blue-400" />
                        <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.2em]">V3.0 Intelligence Hub</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-tight">
                        Operational <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400">Analytics</span>
                    </h1>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-slate-400 text-sm font-medium bg-emerald-500/5 px-3 py-1.5 rounded-full border border-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.05)]">
                            <div className="relative">
                                <Activity size={16} className="text-emerald-500" />
                                <div className="absolute inset-0 bg-emerald-500 blur-sm opacity-50 animate-pulse" />
                            </div>
                            Live Sync: <span className="text-emerald-400 font-bold tabular-nums">{latency || '1.2'}ms</span>
                        </div>
                        <div className="w-1 h-1 rounded-full bg-slate-700" />
                        <div className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                            <Clock size={12} className="text-blue-400" />
                            Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => fetchAnalytics(true)}
                        className={`p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white transition-all active:scale-95 ${isRefreshing ? 'animate-spin' : ''}`}
                    >
                        <RefreshCw size={20} />
                    </button>
                    {!isDispatcher && (
                        <button
                            onClick={exportCSV}
                            className="flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-95 group"
                        >
                            <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
                            Export Data
                        </button>
                    )}
                </div>
            </div>

            {/* ── KPI Matrix ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {stats.length > 0 ? (
                    stats.map((stat, i) => (
                        <KPICard key={i} {...stat} loading={loading} />
                    ))
                ) : (
                    [...Array(4)].map((_, i) => (
                        <div key={i} className="h-44 bg-white/5 rounded-[2.5rem] animate-pulse border border-white/5" />
                    ))
                )}
            </div>

            {/* ── Visual Floor ── */}
            {data && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 relative z-10">
                    <div className="lg:col-span-8 space-y-10">
                        {/* Interactive Main Graph */}
                        <div className="bg-[#1e293b] border border-white/5 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-blue-500">
                                <Activity size={120} />
                            </div>

                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                                <div>
                                    <h3 className="text-2xl font-black text-white tracking-tight uppercase tracking-[0.1em]">Profit Momentum</h3>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Real-time financial telemetry</p>
                                </div>
                                {data?.intelligence?.marketGrowth !== undefined && (
                                    <div className={`flex items-center gap-2 px-4 py-2 ${data.intelligence.marketGrowth >= 0 ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-rose-500/10 border-rose-500/20'} border rounded-2xl transition-all duration-500`}>
                                        {data.intelligence.marketGrowth >= 0 ? <TrendingUp size={16} className="text-emerald-400" /> : <TrendingDown size={16} className="text-rose-400" />}
                                        <span className={`${data.intelligence.marketGrowth >= 0 ? 'text-emerald-400' : 'text-rose-400'} text-xs font-black`}>
                                            {data.intelligence.marketGrowth >= 0 ? '+' : ''}{data.intelligence.marketGrowth.toFixed(1)}% Growth
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="h-[400px] w-full relative">
                                {(!data && loading) ? (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full border-4 border-white/[0.03] border-t-blue-500 animate-spin" />
                                    </div>
                                ) : (
                                    <>
                                        {(!data?.charts?.revenueVsCost || data.charts.revenueVsCost.length === 0) && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-transparent z-20 pointer-events-none">
                                                <div className="text-center space-y-4">
                                                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                                                        <Activity size={32} className="text-slate-700 animate-pulse" />
                                                    </div>
                                                    <div>
                                                        <p className="text-slate-500 font-black uppercase tracking-widest text-[10px]">No Neural Telemetry Detected</p>
                                                        <p className="text-slate-600 text-[8px] font-bold uppercase tracking-widest mt-1">Awaiting data initialization...</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={data?.charts?.revenueVsCost || []}>
                                                <defs>
                                                    <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                                    </linearGradient>
                                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff03" vertical={false} />
                                                <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} dy={15} />
                                                <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} dx={-10} />
                                                <Tooltip content={<TacticalTooltip prefix="₹" />} />
                                                <Area name="Revenue" type="monotone" dataKey="revenue" stroke="#10b98150" strokeWidth={1} fillOpacity={1} fill="url(#colorRevenue)" />
                                                <Area name="Net Profit" type="monotone" dataKey="net" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorNet)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Cost Analysis Bar */}
                        <div className="bg-[#1e293b] border border-white/5 rounded-[3rem] p-10 shadow-2xl">
                            <div className="flex justify-between items-center mb-10">
                                <div>
                                    <h3 className="text-2xl font-black text-white tracking-tight uppercase tracking-[0.1em]">Asset Burn Registry</h3>
                                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">High-drain asset analysis</p>
                                </div>
                                <BarChart2 size={24} className="text-slate-600" />
                            </div>

                            <div className="h-[300px] w-full">
                                {(!data && loading) ? (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full border-4 border-white/[0.03] border-t-emerald-500 animate-spin" />
                                    </div>
                                ) : (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={data?.charts?.costliestVehicles || []}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff03" vertical={false} />
                                            <XAxis dataKey="licensePlate" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} dy={15} />
                                            <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} dx={-10} />
                                            <Tooltip content={<TacticalTooltip prefix="₹" />} />
                                            <Bar dataKey="totalOperationalCost" radius={[12, 12, 0, 0]} barSize={38}>
                                                {(data?.charts?.costliestVehicles || []).map((entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={index === 0 ? '#10b981' : '#10b98180'}
                                                        className="transition-all duration-300 hover:fill-emerald-400"
                                                    />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: Composition & Distribution */}
                    <div className="lg:col-span-4 flex flex-col gap-8">
                        <div className="bg-[#1e293b] border border-white/5 rounded-[2.5rem] p-8 shadow-2xl h-full flex flex-col relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-6 opacity-[0.05] text-cyan-500">
                                <Truck size={80} />
                            </div>

                            <div className="mb-8 relative z-10">
                                <h3 className="text-xl font-black text-white tracking-tight uppercase tracking-[0.1em]">Asset Composition</h3>
                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Fleet structural distribution</p>
                            </div>

                            <div className="flex-1 min-h-[300px] w-full flex items-center justify-center">
                                {(!data && loading) ? (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <div className="w-32 h-32 rounded-full border-4 border-white/[0.03] border-t-cyan-500 animate-spin" />
                                    </div>
                                ) : (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={data?.charts?.assetDistribution || []} layout="horizontal">
                                            <XAxis dataKey="_id" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                                            <YAxis type="number" hide />
                                            <Tooltip content={<TacticalTooltip suffix=" Units" />} />
                                            <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={34}>
                                                {(data?.charts?.assetDistribution || []).map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={['#3b82f6', '#06b6d4', '#10b981'][index % 3]} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                )}
                            </div>

                            <div className="mt-8 space-y-3 relative z-10">
                                {(data?.charts?.assetDistribution || [...Array(3)]).map((item, i) => (
                                    <div key={i} className={`flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl ${(!data && loading) ? 'animate-pulse' : ''}`}>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-2 h-2 rounded-full ${!data ? 'bg-white/10' : ['bg-blue-500', 'bg-cyan-500', 'bg-emerald-500'][i % 3]}`} />
                                            {(!data && loading) ? (
                                                <div className="w-16 h-3 bg-white/5 rounded" />
                                            ) : (
                                                <span className="text-white font-black text-xs uppercase tracking-widest">{item?._id}s</span>
                                            )}
                                        </div>
                                        {(!data && loading) ? (
                                            <div className="w-12 h-3 bg-white/5 rounded" />
                                        ) : (
                                            <span className="text-slate-400 font-bold text-xs">{item?.count || 0} Active</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Financial Summary Table */}
            {!isDispatcher && data?.reports && (
                <div className="bg-[#1e293b] border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl mt-12 group/table transition-all duration-700 hover:border-white/10">
                    <div className="px-12 py-12 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
                        <div>
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
                                <span className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.3em]">Financial Audit Registry</span>
                            </div>
                            <h3 className="text-3xl font-black text-white tracking-tighter">Monthly Capital <span className="text-slate-600">Flux</span></h3>
                            <p className="text-sm text-slate-500 font-medium mt-1">Verified historical telemetry of energy burn and operational overhead.</p>
                        </div>
                        <div className="p-5 bg-white/5 rounded-[2rem] border border-white/10 shadow-xl group-hover/table:rotate-12 transition-transform duration-700">
                            <Calendar size={24} className="text-slate-400" />
                        </div>
                    </div>

                    <div className="overflow-x-auto px-8 pb-10">
                        <table className="w-full text-left border-separate border-spacing-y-4">
                            <thead>
                                <tr>
                                    <th className="px-8 py-4 text-[11px] font-black text-slate-600 uppercase tracking-[0.4em]">Temporal Sync</th>
                                    <th className="px-8 py-4 text-[11px] font-black text-slate-600 uppercase tracking-[0.4em]">Energy Overhead</th>
                                    <th className="px-8 py-4 text-[11px] font-black text-slate-600 uppercase tracking-[0.4em]">Misc Allocation</th>
                                    <th className="px-8 py-4 text-[11px] font-black text-slate-600 uppercase tracking-[0.4em] text-right">Aggregated Net</th>
                                </tr>
                            </thead>
                            <tbody>
                                {!data && loading ? (
                                    [...Array(3)].map((_, idx) => (
                                        <tr key={idx} className="animate-pulse">
                                            <td className="px-8 py-8 bg-white/[0.02] border-y border-l border-white/5 rounded-l-[2rem]">
                                                <div className="w-32 h-6 bg-white/5 rounded" />
                                            </td>
                                            <td className="px-8 py-8 bg-white/[0.02] border-y border-white/5">
                                                <div className="w-20 h-6 bg-white/5 rounded" />
                                            </td>
                                            <td className="px-8 py-8 bg-white/[0.02] border-y border-white/5">
                                                <div className="w-20 h-6 bg-white/5 rounded" />
                                            </td>
                                            <td className="px-8 py-8 bg-white/[0.02] border-y border-r border-white/5 rounded-r-[2rem]">
                                                <div className="w-24 h-8 bg-white/5 rounded-xl ml-auto" />
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    data?.reports?.monthlySummary?.map((row, idx) => (
                                        <tr key={idx} className="group/row transition-all">
                                            <td className="px-8 py-8 bg-white/[0.02] border-y border-l border-white/5 rounded-l-[2rem] group-hover/row:bg-white/[0.04] group-hover/row:border-white/10 transition-all duration-500">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-1.5 h-8 bg-blue-500/30 rounded-full group-hover/row:bg-blue-500 group-hover/row:h-10 transition-all duration-500" />
                                                    <div className="flex flex-col">
                                                        <span className="text-white font-black text-lg tracking-tighter">MO-0{row._id}</span>
                                                        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-0.5">Primary Period</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-8 bg-white/[0.02] border-y border-white/5 group-hover/row:bg-white/[0.04] group-hover/row:border-white/10 transition-all duration-500">
                                                <div className="flex flex-col">
                                                    <span className="text-amber-400 font-black text-base tabular-nums">₹{row.fuelCost.toLocaleString()}</span>
                                                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">Direct Burn</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-8 bg-white/[0.02] border-y border-white/5 group-hover/row:bg-white/[0.04] group-hover/row:border-white/10 transition-all duration-500">
                                                <div className="flex flex-col">
                                                    <span className="text-slate-300 font-black text-base tabular-nums">₹{row.misc.toLocaleString()}</span>
                                                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-1">Operational</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-8 bg-white/[0.02] border-y border-r border-white/5 rounded-r-[2rem] text-right group-hover/row:bg-white/[0.04] group-hover/row:border-white/10 transition-all duration-500">
                                                <div className="flex flex-col items-end">
                                                    <span className="px-5 py-2.5 bg-rose-500/10 text-rose-400 rounded-2xl text-[12px] font-black border border-rose-500/20 shadow-lg shadow-rose-500/5 uppercase tracking-[0.15em] transition-all group-hover/row:scale-105">
                                                        -₹{(row.fuelCost + row.misc).toLocaleString()}
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AnalyticsPage;
