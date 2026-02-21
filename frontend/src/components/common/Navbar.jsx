import { Search, Bell, User as UserIcon, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLE_CONFIG } from '../../utils/constants';

const Navbar = ({ onMenuClick }) => {
    const { user } = useAuth();
    const roleConfig = ROLE_CONFIG.find(r => r.id === user?.role);

    return (
        <header className="h-16 bg-[#0a0f1e]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
            {/* Search & Menu (Left) */}
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 text-slate-400 hover:bg-white/5 rounded-lg transition-colors"
                >
                    <Menu size={20} />
                </button>

                <div className="relative max-w-md w-full hidden sm:block">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                        type="text"
                        placeholder="Search trips, vehicles, or drivers..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-1.5 pl-10 pr-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.08] transition-all"
                    />
                </div>
            </div>

            {/* Profile & Notifications (Right) */}
            <div className="flex items-center gap-3 sm:gap-6">
                <button className="relative p-2 text-slate-400 hover:bg-white/5 rounded-lg transition-colors group">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#0a0f1e]"></span>
                    <div className="absolute right-0 mt-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                        Notifications
                    </div>
                </button>

                <div className="h-8 w-px bg-white/5"></div>

                <div className="flex items-center gap-3 pl-2">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-white leading-tight">{user?.fullName}</p>
                        <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mt-0.5">
                            {roleConfig?.label || 'Fleet User'}
                        </p>
                    </div>

                    <div className="relative group">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${roleConfig?.gradient || 'from-slate-700 to-slate-800'} flex items-center justify-center shadow-lg cursor-pointer ring-2 ring-transparent group-hover:ring-blue-500/30 transition-all`}>
                            <UserIcon size={18} className="text-white" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
