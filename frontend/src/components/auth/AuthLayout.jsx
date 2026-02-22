import { Shield, Truck, BarChart3, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const AuthLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#0a0f1e] flex flex-col lg:flex-row relative overflow-hidden font-inter selection:bg-blue-500/30 selection:text-white">
            {/* ── Background Mesh Gradients ── */}
            <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse duration-[8s]" />
            <div className="absolute bottom-[-15%] left-[-5%] w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[10s]" />
            <div className="absolute inset-0 bg-grid pointer-events-none opacity-[0.14] [mask-image:radial-gradient(ellipse_at_center,black_transparent_70%)]" />

            {/* ── Left Panel: Branding & Features ── */}
            <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative z-10 border-r border-white/5 bg-white/[0.01] overflow-hidden">
                {/* Floating Glow */}
                <div className="absolute top-1/4 -left-1/4 w-full h-full bg-blue-500/5 blur-[100px] pointer-events-none animate-pulse" />

                <Link to="/" className="inline-flex flex-col gap-6 group animate-fade-in transition-all duration-700 hover:opacity-90 active:scale-[0.98] w-fit">
                    <div className="flex items-center gap-5">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-indigo-500 to-indigo-600 rounded-[20px] flex items-center justify-center shadow-2xl shadow-blue-500/40 border border-white/10 ring-4 ring-blue-500/5 group-hover:scale-105 transition-transform duration-500 group-hover:rotate-[-2deg]">
                            <Truck className="text-white" size={28} />
                        </div>
                        <div className="relative">
                            <span className="text-3xl font-bold tracking-tight text-white uppercase tracking-widest">FleetFlow</span>
                            <div className="absolute -bottom-2 left-0 h-[3px] w-full bg-gradient-to-r from-blue-500 via-indigo-600 to-transparent rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                        </div>
                    </div>

                    <div className="px-5 py-2 rounded-xl bg-[#0f172a]/90 border border-blue-500/30 backdrop-blur-2xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.1)] group-hover:border-blue-500/50 transition-colors w-fit">
                        <span className="text-blue-400 text-[10px] font-black uppercase tracking-[0.25em]">
                            V3.0 Intelligence Hub
                        </span>
                    </div>
                </Link>

                <div className="max-w-lg relative mt-16">
                    <div className="space-y-4">
                        <h1 className="text-5xl xl:text-6xl font-black text-white leading-[1.1] tracking-tight">
                            The Next <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-indigo-300">
                                Logistics Hub
                            </span>
                        </h1>
                    </div>

                    <p className="text-slate-400 mt-6 text-lg xl:text-xl leading-relaxed font-medium">
                        Optimize your delivery lifecycle, monitor driver safety, and track financial performance with our rule-based digital hub.
                    </p>

                    <div className="mt-10 space-y-6">
                        <FeatureItem
                            icon={<Shield className="text-blue-400" size={20} />}
                            title="Secure RBAC"
                            desc="Role-based access control ensuring every user has exactly what they need."
                            delay="0.1s"
                        />
                        <FeatureItem
                            icon={<BarChart3 className="text-indigo-400" size={20} />}
                            title="Real-time Analytics"
                            desc="Instant insights into fleet health, fuel efficiency, and operational costs."
                            delay="0.2s"
                        />
                        <FeatureItem
                            icon={<Globe className="text-cyan-400" size={20} />}
                            title="Global Operations"
                            desc="Manage multiple regions, routes, and hubs from a single command center."
                            delay="0.3s"
                        />
                    </div>
                </div>

                <div className="text-sm text-slate-500/60 font-medium flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                    © {new Date().getFullYear()} FleetFlow Logistics Solutions • V3.0 Elite Architecture.
                </div>
            </div>

            {/* ── Right Panel: Auth Form ── */}
            <div className="flex-1 flex flex-col relative z-10 overflow-y-auto custom-scrollbar bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.03)_0%,transparent_50%)]">
                {/* Mobile Header */}
                <div className="lg:hidden flex items-center justify-center py-16 px-6">
                    <Link to="/" className="flex flex-col items-center gap-6 group">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[20px] flex items-center justify-center shadow-xl shadow-blue-500/20 border border-white/10 ring-4 ring-blue-500/5 transition-transform group-hover:scale-110">
                                <Truck className="text-white" size={28} />
                            </div>
                            <div className="relative">
                                <span className="text-3xl font-black tracking-tighter text-white uppercase">FleetFlow</span>
                                <div className="absolute -bottom-2 left-0 h-[3px] w-full bg-gradient-to-r from-blue-500 to-transparent rounded-full shadow-[0_0_10px_rgba(59,130,246,0.4)]" />
                            </div>
                        </div>
                        <div className="px-5 py-2 rounded-full bg-[#0f172a]/80 border border-blue-500/20 backdrop-blur-md">
                            <span className="text-blue-400 text-xs font-black uppercase tracking-[0.25em]">
                                V3.0 Intelligence Hub
                            </span>
                        </div>
                    </Link>
                </div>

                <div className="flex-1 flex items-center justify-center p-4 lg:p-8 min-h-full">
                    <div className="w-full max-w-[480px] relative group animate-fade-in-up duration-700">
                        {/* Interactive Border Glow */}
                        <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500/30 to-indigo-600/30 rounded-[2rem] blur opacity-30 group-hover:opacity-60 transition duration-1000" />

                        <div className="relative glass-card p-8 lg:p-10 rounded-[2rem] border border-white/10 shadow-[0_22px_70px_4px_rgba(0,0,0,0.56)] bg-[#0f172a]/60 backdrop-blur-3xl overflow-hidden">
                            {/* Subtle internal glow */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[60px] pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 blur-[60px] pointer-events-none" />

                            <div className="relative">{children}</div>
                        </div>
                    </div>
                </div>

                {/* Mobile Footer */}
                <div className="lg:hidden p-10 text-center text-xs text-slate-600 font-medium uppercase tracking-[0.2em] opacity-60">
                    Efficient • Modular • Secure
                </div>
            </div>
        </div>
    );
};

const FeatureItem = ({ icon, title, desc, delay }) => (
    <div
        className="flex items-start gap-6 group cursor-default animate-fade-in-left"
        style={{ animationDelay: delay, animationFillMode: 'both' }}
    >
        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-blue-500/40 group-hover:bg-blue-500/10 group-hover:scale-110 transition-all duration-300 shrink-0 shadow-lg group-hover:shadow-blue-500/20">
            <div className="group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] transition-all">
                {icon}
            </div>
        </div>
        <div>
            <h4 className="text-white font-bold text-base group-hover:text-blue-400 transition-colors tracking-tight">{title}</h4>
            <p className="text-slate-500 text-sm mt-1.5 leading-relaxed font-medium group-hover:text-slate-400 transition-colors">{desc}</p>
        </div>
    </div>
);

export default AuthLayout;
