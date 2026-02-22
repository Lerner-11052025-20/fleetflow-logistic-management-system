import { Shield, Truck, MapPin, AlertTriangle, BarChart2, Check } from 'lucide-react';

const ICONS = { Shield, Truck, MapPin, AlertTriangle, BarChart2 };

/**
 * RoleCard — selectable role card with icon, gradient, description, and check animation
 */
const RoleCard = ({ role, selected, onSelect }) => {
    const Icon = ICONS[role.icon] || Shield;

    return (
        <button
            type="button"
            onClick={() => onSelect(role.id)}
            className={`w-full group relative p-4 rounded-2xl transition-all duration-300 text-left overflow-hidden border ${selected
                ? 'bg-blue-600/10 border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.1)]'
                : 'bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]'
                }`}
            aria-pressed={selected}
            aria-label={`Select role: ${role.label}`}
        >
            {/* Active Glow Effect */}
            {selected && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent pointer-events-none" />
            )}

            <div className="flex items-center gap-3 relative z-10">
                {/* Icon badge */}
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center flex-shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={18} className="text-white drop-shadow-md" />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                    <p className={`text-sm font-bold tracking-tight transition-colors duration-300 ${selected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                        {role.label}
                    </p>
                    <p className={`text-[10px] mt-0.5 leading-snug truncate transition-colors duration-300 ${selected ? 'text-blue-300/80' : 'text-slate-500 group-hover:text-slate-400'}`}>
                        {role.description}
                    </p>
                </div>

                {/* Selection Indicator */}
                <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${selected
                        ? 'bg-blue-500 border-blue-400 scale-100'
                        : 'bg-transparent border-white/10 scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-90 group-hover:border-white/20'
                    }`}>
                    <Check size={10} className={`text-white transition-opacity duration-300 ${selected ? 'opacity-100' : 'opacity-0'}`} strokeWidth={4} />
                </div>
            </div>
        </button>
    );
};

export default RoleCard;
