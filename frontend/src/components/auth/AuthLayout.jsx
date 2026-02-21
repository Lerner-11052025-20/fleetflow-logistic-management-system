import { Shield, Truck, BarChart3, Globe } from 'lucide-react';

const AuthLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#0a0f1e] flex flex-col lg:flex-row relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] -ml-32 -mb-32 pointer-events-none" />
            <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />

            {/* Left Panel: Branding & Features (Desktop Only) */}
            <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative z-10 border-r border-white/5 bg-white/[0.01]">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Truck className="text-white" size={20} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">FleetFlow</span>
                </div>

                <div className="max-w-md">
                    <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight">
                        The Next Evolution in <br />
                        <span className="gradient-text">Logistics Management</span>
                    </h1>
                    <p className="text-slate-400 mt-6 text-lg leading-relaxed">
                        Optimize your delivery lifecycle, monitor driver safety, and track financial performance with our rule-based digital hub.
                    </p>

                    <div className="mt-12 space-y-6">
                        <FeatureItem
                            icon={<Shield className="text-blue-400" size={18} />}
                            title="Secure RBAC"
                            desc="Role-based access control ensuring every user has exactly what they need."
                        />
                        <FeatureItem
                            icon={<BarChart3 className="text-indigo-400" size={18} />}
                            title="Real-time Analytics"
                            desc="Instant insights into fleet health, fuel efficiency, and operational costs."
                        />
                        <FeatureItem
                            icon={<Globe className="text-cyan-400" size={18} />}
                            title="Global Operations"
                            desc="Manage multiple regions, routes, and hubs from a single command center."
                        />
                    </div>
                </div>

                <div className="text-sm text-slate-500">
                    © 2024 FleetFlow Logistics Solutions. All rights reserved.
                </div>
            </div>

            {/* Right Panel: Auth Form */}
            <div className="flex-1 flex flex-col relative z-10 overflow-y-auto">
                {/* Mobile Header */}
                <div className="lg:hidden flex items-center justify-center p-8">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                            <Truck className="text-white" size={16} />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-white uppercase tracking-widest">FleetFlow</span>
                    </div>
                </div>

                <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
                    <div className="w-full max-w-[440px] glass-card p-8 lg:p-10 rounded-[2rem] shadow-2xl relative">
                        {/* Subtle glow effect behind the form */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/5 blur-[80px] pointer-events-none" />
                        <div className="relative">{children}</div>
                    </div>
                </div>

                {/* Mobile Footer */}
                <div className="lg:hidden p-8 text-center text-xs text-slate-600">
                    © 2024 FleetFlow. Efficient. Modular. Secure.
                </div>
            </div>
        </div>
    );
};

const FeatureItem = ({ icon, title, desc }) => (
    <div className="flex items-start gap-4 group cursor-default">
        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center group-hover:border-blue-500/30 transition-colors shrink-0">
            {icon}
        </div>
        <div>
            <h4 className="text-white font-semibold text-sm group-hover:text-blue-400 transition-colors">{title}</h4>
            <p className="text-slate-500 text-xs mt-1 leading-normal">{desc}</p>
        </div>
    </div>
);

export default AuthLayout;
