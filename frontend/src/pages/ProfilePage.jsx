import { useState, useEffect } from 'react';
import {
    User, Mail, Shield, Calendar, MapPin, Phone,
    Edit2, Camera, Zap, Activity, Award, Clock,
    Lock, CheckCircle, AlertTriangle, Terminal,
    LayoutDashboard, TrendingUp, BarChart3, Settings
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ROLE_CONFIG } from '../utils/constants';

const ProfilePage = () => {
    const { user } = useAuth();
    const [mounted, setMounted] = useState(false);
    const roleConfig = ROLE_CONFIG.find(r => r.id === user?.role);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    // RBAC Specific Widget Logic
    const renderRoleIntelligence = () => {
        switch (user?.role) {
            case 'ADMIN':
                return <AdminIntelligence />;
            case 'FLEET_MANAGER':
                return <ManagerIntelligence />;
            case 'DRIVER':
                return <DriverIntelligence />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen pb-20 px-4 pt-4 lg:pt-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
            {/* ── Immersive Profile Hero ── */}
            <div className="relative group perspective-1000">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 via-indigo-600/20 to-blue-600/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-75 transition duration-1000" />

                <div className="relative glass-card rounded-[3rem] border border-white/10 overflow-hidden bg-[#0f172a]/40 backdrop-blur-3xl p-8 md:p-12 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.5)]">
                    {/* Background Decorative Elements */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -mr-64 -mt-64 animate-pulse duration-[10s]" />
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[100px] -ml-32 -mb-32 animate-pulse" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-10">
                        {/* Avatar Hub */}
                        <div className="relative shrink-0">
                            <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/30 to-indigo-500/30 rounded-[2.5rem] blur-xl animate-pulse" />
                            <div className={`w-40 h-40 md:w-52 md:h-52 rounded-[2.5rem] bg-gradient-to-br ${roleConfig?.gradient || 'from-slate-700 to-slate-800'} p-1 shadow-2xl relative group/avatar cursor-pointer`}>
                                <div className="w-full h-full rounded-[2.2rem] bg-[#0f172a] flex items-center justify-center overflow-hidden transition-transform duration-500 group-hover/avatar:scale-[0.98] relative">
                                    <div className={`absolute inset-0 bg-gradient-to-br ${roleConfig?.gradient} opacity-20`} />
                                    <User size={84} className="text-white relative z-10 drop-shadow-2xl" strokeWidth={1.5} />
                                </div>
                                <button className="absolute -bottom-2 -right-2 w-12 h-12 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl shadow-xl border-4 border-[#0f172a] flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-20">
                                    <Camera size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1 text-center md:text-left pt-2">
                            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 animate-fade-in-up">
                                <Zap size={14} className="text-blue-400" />
                                <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.2em]">{roleConfig?.label || 'Fleet User'} Level</span>
                            </div>

                            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter mb-4 animate-fade-in-up [animation-delay:100ms]">
                                {user?.fullName}
                            </h1>

                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 text-slate-400 font-medium">
                                <div className="flex items-center gap-2.5 bg-white/5 px-4 py-2 rounded-xl border border-white/5 transition-colors hover:border-white/10 hover:bg-white/[0.07] cursor-pointer group/item">
                                    <Mail size={16} className="text-blue-500 transition-colors group-hover/item:text-blue-400" />
                                    <span className="text-sm">{user?.email}</span>
                                </div>
                                <div className="flex items-center gap-2.5 bg-white/5 px-4 py-2 rounded-xl border border-white/5 transition-colors hover:border-white/10 hover:bg-white/[0.07] cursor-pointer group/item">
                                    <Calendar size={16} className="text-indigo-500 transition-colors group-hover/item:text-indigo-400" />
                                    <span className="text-sm tracking-tight">Joined {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                                </div>
                            </div>

                            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4">
                                <button className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-blue-500/25 transition-all active:scale-[0.98] group">
                                    <Edit2 size={18} className="group-hover:rotate-12 transition-transform" />
                                    Edit Command Profile
                                </button>
                                <button className="inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white font-bold px-8 py-4 rounded-2xl border border-white/10 transition-all active:scale-[0.98]">
                                    <Settings size={18} />
                                    Access Settings
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Intelligence Layer ── */}
            {renderRoleIntelligence()}

            {/* ── Core Account Infrastructure ── */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Security Hub */}
                <div className="glass-card rounded-[2.5rem] p-4 bg-white/[0.02] border border-white/5 group hover:border-blue-500/20 transition-all duration-500 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[50px] -mr-16 -mt-16 pointer-events-none" />
                    <div className="relative p-6">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                                    <Shield size={20} className="text-blue-400" />
                                </div>
                                Security Protocol
                            </h2>
                            <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                                Enhanced
                            </div>
                        </div>

                        <div className="space-y-4">
                            <SecurityItem
                                label="Multi-Factor Auth"
                                status="Enabled"
                                icon={<CheckCircle size={14} className="text-emerald-400" />}
                                color="bg-emerald-400"
                            />
                            <SecurityItem
                                label="Session Token"
                                status="Valid (24h)"
                                icon={<Clock size={14} className="text-blue-400" />}
                                color="bg-blue-400"
                            />
                            <div className="pt-4 border-t border-white/5 mt-4">
                                <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-3 ml-1 opacity-70">
                                    Access Credentials</label>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group/field transition-all hover:bg-white/[0.08]">
                                    <div className="flex items-center gap-3">
                                        <Lock size={16} className="text-slate-600 group-hover/field:text-blue-400" />
                                        <span className="text-slate-400 tracking-[0.3em] font-bold">••••••••••••</span>
                                    </div>
                                    <button className="text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-blue-300">Rotate Key</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Logistics Hub Assignment */}
                <div className="glass-card rounded-[2.5rem] p-4 bg-white/[0.02] border border-white/5 group hover:border-indigo-500/20 transition-all duration-500 overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[50px] -mr-16 -mt-16 pointer-events-none" />
                    <div className="relative p-6">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                                    <MapPin size={20} className="text-indigo-400" />
                                </div>
                                Hub Deployment
                            </h2>
                            <button className="text-[10px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors">
                                View Map
                            </button>
                        </div>

                        <div className="space-y-6">
                            <AssignmentItem
                                icon={<MapPin size={18} />}
                                color="bg-blue-500"
                                label="Assigned Hub"
                                value="Western Logistics Hub (HQ)"
                            />
                            <AssignmentItem
                                icon={<Phone size={18} />}
                                color="bg-emerald-500"
                                label="Dispatch Direct"
                                value="+1 (555) 012-3456"
                            />

                            <div className="bg-gradient-to-br from-indigo-500/10 to-blue-500/5 p-5 rounded-[1.5rem] border border-white/5 flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Personnel ID</p>
                                    <p className="text-white font-mono font-bold tracking-tight">FF-{Math.floor(1000 + Math.random() * 9000)}-HUB</p>
                                </div>
                                <Award size={24} className="text-indigo-400/50" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ── RBAC Intelligence Widgets ── */

const AdminIntelligence = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up [animation-delay:200ms]">
        <StatCard
            label="System Health"
            value="99.9%"
            sub="All Services Operational"
            color="text-emerald-400"
            icon={<Activity size={20} />}
        />
        <StatCard
            label="Active Fleet"
            value="142"
            sub="+12 Today"
            color="text-blue-400"
            icon={<Truck size={20} />}
        />
        <StatCard
            label="Security Audits"
            value="Passed"
            sub="Last 24h Clean"
            color="text-indigo-400"
            icon={<Shield size={20} />}
        />
    </div>
);

const ManagerIntelligence = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up [animation-delay:200ms]">
        <StatCard
            label="Fleet Load"
            value="84%"
            sub="Optimal Efficiency"
            color="text-blue-400"
            icon={<TrendingUp size={20} />}
        />
        <StatCard
            label="Trip Completion"
            value="98.2%"
            sub="Target Exceeded"
            color="text-emerald-400"
            icon={<CheckCircle size={20} />}
        />
        <StatCard
            label="Cost Per Unit"
            value="$4.12"
            sub="-5% from last week"
            color="text-indigo-400"
            icon={<BarChart3 size={20} />}
        />
    </div>
);

const DriverIntelligence = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up [animation-delay:200ms]">
        <StatCard
            label="Driving Score"
            value="96"
            sub="Elite Performance"
            color="text-emerald-400"
            icon={<Award size={20} />}
        />
        <StatCard
            label="Total Distance"
            value="2.4k"
            sub="KM This Month"
            color="text-blue-400"
            icon={<MapPin size={20} />}
        />
        <StatCard
            label="Safety Rating"
            value="A+"
            sub="No Incidents"
            color="text-indigo-400"
            icon={<Shield size={20} />}
        />
    </div>
);

/* ── Helper Components ── */

const StatCard = ({ label, value, sub, color, icon }) => (
    <div className="glass-card p-6 rounded-[2rem] border border-white/5 bg-white/[0.03] group hover:bg-white/[0.08] transition-all hover:-translate-y-1">
        <div className="flex items-center gap-3 mb-4">
            <div className={`w-10 h-10 rounded-xl bg-[#0f172a] flex items-center justify-center border border-white/10 ${color}`}>
                {icon}
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</p>
        </div>
        <h3 className={`text-4xl font-black tracking-tighter mb-1 ${color}`}>{value}</h3>
        <p className="text-slate-400 text-xs font-medium">{sub}</p>
    </div>
);

const SecurityItem = ({ label, status, icon, color }) => (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/5 group hover:bg-white/[0.06] transition-colors">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-300">
            <div className={`w-2 h-2 rounded-full ${color} shadow-[0_0_8px_rgba(0,0,0,0.5)]`} />
            {label}
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-white">
            {icon}
            {status}
        </div>
    </div>
);

const AssignmentItem = ({ icon, color, label, value }) => (
    <div className="flex items-start gap-4 p-2">
        <div className={`w-12 h-12 rounded-2xl ${color}/10 border border-${color}/20 flex items-center justify-center shrink-0`}>
            <div className={`${color.replace('bg-', 'text-')}`}>{icon}</div>
        </div>
        <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
            <p className="text-white font-bold tracking-tight text-lg leading-tight">{value}</p>
        </div>
    </div>
);

export default ProfilePage;
