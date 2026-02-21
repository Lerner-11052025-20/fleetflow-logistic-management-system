import { Filter, Truck, MapPin, Globe, ChevronDown } from 'lucide-react';

const FleetFilters = ({ filters, onFilterChange }) => {
    return (
        <div className="flex flex-wrap items-center gap-3 mb-8 animate-fade-in">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-slate-400">
                <Filter size={16} />
                <span className="text-xs font-semibold uppercase tracking-wider">Filters:</span>
            </div>

            {/* Vehicle Type Filter */}
            <FilterDropdown
                icon={<Truck size={16} />}
                label="Vehicle Type"
                options={['All Types', 'Truck', 'Van', 'Bike']}
                value={filters.vehicleType}
                onChange={(val) => onFilterChange('vehicleType', val)}
            />

            {/* Status Filter */}
            <FilterDropdown
                icon={<TrendingUp size={16} />} // Reuse an icon or leave empty
                label="Status"
                options={['All Status', 'Available', 'On Trip', 'In Shop']}
                value={filters.status}
                onChange={(val) => onFilterChange('status', val)}
            />

            {/* Region Filter */}
            <FilterDropdown
                icon={<Globe size={16} />}
                label="Region"
                options={['All Regions', 'North', 'South', 'East', 'West', 'Central']}
                value={filters.region}
                onChange={(val) => onFilterChange('region', val)}
            />

            {/* Clear Filters (Optional) */}
            {(filters.vehicleType !== 'All Types' || filters.status !== 'All Status' || filters.region !== 'All Regions') && (
                <button
                    onClick={() => {
                        onFilterChange('vehicleType', 'All Types');
                        onFilterChange('status', 'All Status');
                        onFilterChange('region', 'All Regions');
                    }}
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors pl-2"
                >
                    Reset Filters
                </button>
            )}
        </div>
    );
};

const FilterDropdown = ({ icon, label, options, value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-3 py-2 bg-white/5 border ${value.includes('All') ? 'border-white/10' : 'border-blue-500/50'} rounded-xl text-xs text-slate-200 hover:bg-white/[0.08] transition-all`}
            >
                <span className="text-slate-500">{icon}</span>
                <span>{value}</span>
                <ChevronDown size={14} className={`text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)}></div>
                    <div className="absolute top-full left-0 mt-2 w-48 bg-slate-900 border border-white/10 rounded-xl shadow-2xl py-2 z-20 animate-fade-in">
                        <p className="px-4 py-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</p>
                        {options.map((opt) => (
                            <button
                                key={opt}
                                onClick={() => { onChange(opt); setIsOpen(false); }}
                                className={`w-full text-left px-4 py-2 text-sm transition-colors ${value === opt ? 'bg-blue-600/20 text-blue-400' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

// Internal icon for filter status
const TrendingUp = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
        <polyline points="16 7 22 7 22 13"></polyline>
    </svg>
);

import { useState } from 'react';

export default FleetFilters;
