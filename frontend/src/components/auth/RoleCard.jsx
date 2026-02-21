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
            className={`role-card p-3 rounded-xl relative ${selected ? 'selected' : ''}`}
            aria-pressed={selected}
            aria-label={`Select role: ${role.label}`}
        >
            <div className="flex items-center gap-3">
                {/* Icon badge */}
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <Icon size={16} className="text-white" />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold leading-tight ${selected ? 'text-white' : 'text-slate-200'}`}>
                        {role.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-snug truncate">{role.description}</p>
                </div>

                {/* Checkmark */}
                {selected && (
                    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 animate-fade-in">
                        <Check size={11} className="text-white" strokeWidth={3} />
                    </div>
                )}
            </div>
        </button>
    );
};

export default RoleCard;
