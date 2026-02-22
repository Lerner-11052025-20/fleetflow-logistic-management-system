import { Link, NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Truck,
    MapPin,
    Wrench,
    Fuel,
    Users,
    BarChart3,
    Settings,
    ChevronLeft,
    LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLES, ROUTES } from '../../utils/constants';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const { user, logout } = useAuth();

    const NAV_ITEMS = [
        { icon: LayoutDashboard, label: 'Command Center', path: ROUTES.DASHBOARD, roles: [ROLES.ADMIN, ROLES.FLEET_MANAGER, ROLES.DISPATCHER, ROLES.SAFETY_OFFICER, ROLES.FINANCIAL_ANALYST] },
        { icon: Truck, label: 'Vehicle Registry', path: ROUTES.VEHICLES, roles: [ROLES.ADMIN, ROLES.FLEET_MANAGER, ROLES.DISPATCHER] },
        { icon: MapPin, label: 'Trip Management', path: ROUTES.TRIPS, roles: [ROLES.ADMIN, ROLES.DISPATCHER] },
        { icon: Wrench, label: 'Maintenance', path: ROUTES.MAINTENANCE, roles: [ROLES.ADMIN, ROLES.FLEET_MANAGER] },
        { icon: Fuel, label: 'Fuel Logs', path: ROUTES.FUEL, roles: [ROLES.ADMIN, ROLES.FINANCIAL_ANALYST] },
        { icon: Users, label: 'Drivers', path: ROUTES.DRIVERS, roles: [ROLES.ADMIN, ROLES.SAFETY_OFFICER] },
        { icon: BarChart3, label: 'Operational Analytics', path: ROUTES.ANALYTICS, roles: [ROLES.ADMIN, ROLES.FINANCIAL_ANALYST] },
    ];

    // Filter items based on user role
    const filteredNavItems = NAV_ITEMS.filter(item => item.roles.includes(user?.role));

    return (
        <aside className={`fixed inset-y-0 left-0 z-50 bg-[#0a0f1e] border-r border-white/5 transition-all duration-300 ease-in-out ${isOpen ? 'w-64' : 'w-20'}`}>
            <div className="flex flex-col h-full p-4">
                {/* Logo Section */}
                <Link to="/" className="flex items-center gap-3 mb-10 px-2 overflow-hidden h-10 group cursor-pointer">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0 group-hover:scale-105 transition-transform">
                        <Truck className="text-white" size={20} />
                    </div>
                    {isOpen && <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap group-hover:text-blue-400 transition-colors">FleetFlow</span>}
                </Link>

                {/* Navigation Items */}
                <nav className="flex-1 space-y-2 overflow-y-auto no-scrollbar">
                    {filteredNavItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `
                flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group
                ${isActive
                                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                                    : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200 border border-transparent'
                                }
              `}
                        >
                            <item.icon size={20} className="shrink-0" />
                            {isOpen && <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>}
                            {!isOpen && (
                                <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-xl">
                                    {item.label}
                                </div>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom Section */}
                <div className="mt-auto pt-6 space-y-2 border-t border-white/5">
                    <button className="w-full flex items-center gap-3 p-3 rounded-lg text-slate-400 hover:bg-white/[0.03] hover:text-slate-200 transition-all group relative">
                        <Settings size={20} className="shrink-0" />
                        {isOpen && <span className="text-sm font-medium">Settings</span>}
                        {!isOpen && (
                            <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-xl">
                                Settings
                            </div>
                        )}
                    </button>

                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 p-3 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-all group relative"
                    >
                        <LogOut size={20} className="shrink-0" />
                        {isOpen && <span className="text-sm font-medium">Sign Out</span>}
                        {!isOpen && (
                            <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 shadow-xl">
                                Sign Out
                            </div>
                        )}
                    </button>

                    {/* Sidebar Toggle (Desktop) */}
                    <button
                        onClick={toggleSidebar}
                        className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-slate-800 border border-white/10 rounded-full items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/50 transition-all shadow-lg"
                    >
                        <ChevronLeft size={14} className={`transition-transform duration-300 ${isOpen ? '' : 'rotate-180'}`} />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
