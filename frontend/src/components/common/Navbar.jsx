import { Search, User as UserIcon, Menu, Truck, MapPin, Users, Loader2, X, ChevronRight, Command } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSearch } from '../../context/SearchContext';
import { ROLE_CONFIG } from '../../utils/constants';

const Navbar = ({ onMenuClick }) => {
    const { user } = useAuth();
    const { query, setQuery, results, loading, isOpen, setIsOpen } = useSearch();
    const navigate = useNavigate();
    const roleConfig = ROLE_CONFIG.find(r => r.id === user?.role);

    return (
        <header className="h-16 bg-[#0a0f1e]/80 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40">
            {/* Left — branding + menu button */}
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 text-slate-400 hover:bg-white/5 rounded-lg transition-colors"
                >
                    <Menu size={20} />
                </button>

                {/* V3.0 branding */}
                <div className="hidden lg:flex items-center gap-2.5 select-none">
                    <span className="px-2 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/25 text-blue-400 text-[10px] font-black tracking-widest uppercase">
                        V3.0
                    </span>
                    <span className="text-[11px] font-black text-white/80 uppercase tracking-[0.22em]">
                        Intelligence Hub
                    </span>
                </div>
            </div>

            {/* Center — search bar */}
            <div className="flex-1 flex justify-center px-4">
                <div className="relative w-full max-w-[520px] hidden sm:block">
                    <div className="relative group">
                        {/* left icon */}
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                            {loading
                                ? <Loader2 size={16} className="text-blue-400 animate-spin" />
                                : <Search size={16} className="text-slate-400 group-focus-within:text-blue-400 transition-colors" />
                            }
                        </div>

                        <input
                            type="text"
                            value={query}
                            onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
                            onFocus={() => setIsOpen(true)}
                            placeholder="Search trips, vehicles, drivers…"
                            className="w-full bg-white/[0.06] backdrop-blur-xl border border-white/10
                                       rounded-full py-3 pl-11 pr-28
                                       text-[13px] text-white font-medium placeholder:text-slate-500
                                       focus:outline-none focus:border-blue-500/40 focus:bg-white/[0.1]
                                       focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]
                                       transition-all duration-200"
                        />

                        {/* right side: KBD hint + clear */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                            {query ? (
                                <button
                                    onClick={() => { setQuery(''); setIsOpen(false); }}
                                    className="p-1 text-slate-500 hover:text-white transition-colors rounded-full hover:bg-white/10"
                                >
                                    <X size={13} />
                                </button>
                            ) : (
                                <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg
                                                bg-white/5 border border-white/10
                                                text-[10px] font-black text-slate-600 uppercase tracking-widest select-none">
                                    <Command size={9} /> K
                                </kbd>
                            )}
                        </div>
                    </div>

                    {/* ── Search Results Dropdown ── */}
                    {isOpen && query.length >= 2 && (
                        <>
                            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                            <div className="absolute top-full left-0 mt-2 w-full max-h-[480px] bg-[#1e293b] border border-white/10 rounded-2xl shadow-2xl overflow-y-auto z-20 animate-in fade-in slide-in-from-top-2 duration-200">
                                {/* Vehicles */}
                                {results.vehicles.length > 0 && (
                                    <div className="p-2">
                                        <div className="px-3 py-1.5 flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                            <Truck size={12} /> Vehicles
                                        </div>
                                        {results.vehicles.map(v => (
                                            <button
                                                key={`vehicle-${v.id || v.licensePlate}`}
                                                onClick={() => { navigate('/vehicles'); setIsOpen(false); }}
                                                className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-left transition-colors group"
                                            >
                                                <div>
                                                    <p className="text-sm font-bold text-white group-hover:text-blue-400">{v.licensePlate}</p>
                                                    <p className="text-[10px] text-slate-400">{v.modelName} • {v.vehicleType}</p>
                                                </div>
                                                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${v.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
                                                    {v.status}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* Trips */}
                                {results.trips.length > 0 && (
                                    <div className="p-2 border-t border-white/5">
                                        <div className="px-3 py-1.5 flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                            <MapPin size={12} /> Active Trips
                                        </div>
                                        {results.trips.map(t => (
                                            <button
                                                key={`trip-${t.id || t.tripId}`}
                                                onClick={() => { navigate('/trips'); setIsOpen(false); }}
                                                className="w-full p-3 rounded-xl hover:bg-white/5 text-left transition-colors group"
                                            >
                                                <div className="flex justify-between items-start">
                                                    <p className="text-sm font-bold text-white group-hover:text-blue-400">{t.tripId}</p>
                                                    <span className="text-[9px] text-slate-500 font-mono tracking-tighter uppercase">{t.status}</span>
                                                </div>
                                                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                                                    {t.origin} <ChevronRight size={10} /> {t.destination}
                                                </p>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* Drivers */}
                                {results.drivers.length > 0 && (
                                    <div className="p-2 border-t border-white/5">
                                        <div className="px-3 py-1.5 flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                            <Users size={12} /> Fleet Personnel
                                        </div>
                                        {results.drivers.map(d => (
                                            <button
                                                key={`driver-${d.id || d.fullName}`}
                                                onClick={() => { navigate('/drivers'); setIsOpen(false); }}
                                                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-left transition-colors group"
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5">
                                                    <Users size={14} className="text-slate-400" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-white group-hover:text-blue-400">{d.fullName}</p>
                                                    <p className="text-[10px] text-slate-400">{d.licenseNumber} • {d.phoneNumber}</p>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {results.vehicles.length === 0 && results.trips.length === 0 && results.drivers.length === 0 && !loading && (
                                    <div className="p-8 text-center">
                                        <Search size={24} className="mx-auto text-slate-700 mb-3" />
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">No matching assets found</p>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Right — profile */}
            <div className="flex items-center gap-3 sm:gap-5 flex-1 justify-end">
                <div className="flex items-center gap-3 pl-2">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-white leading-tight">{user?.fullName}</p>
                        <p className="text-[10px] font-medium text-slate-500 uppercase tracking-[0.2em] mt-0.5">
                            {roleConfig?.label || 'Fleet User'}
                        </p>
                    </div>

                    <Link to="/profile" className="relative group">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${roleConfig?.gradient || 'from-slate-700 to-slate-800'} flex items-center justify-center shadow-lg cursor-pointer ring-2 ring-transparent group-hover:ring-blue-500/30 transition-all`}>
                            <UserIcon size={18} className="text-white" />
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
