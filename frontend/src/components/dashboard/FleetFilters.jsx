import { useRef, useEffect, memo } from 'react';
import {
    Truck, TrendingUp,
    X, ArrowUpDown, Search,
    Target
} from 'lucide-react';

import TacticalDropdown from '../common/TacticalDropdown';

/* ─────────────────────────────────────────────────────────
   Option maps
   ───────────────────────────────────────────────────────── */
const TYPE_OPTIONS = [
    { value: 'All Types', label: 'All Types' },
    { value: 'Truck', label: 'Truck' },
    { value: 'Van', label: 'Van' },
    { value: 'Bike', label: 'Bike' },
];

const STATUS_OPTIONS = [
    { value: 'All Status', label: 'All Status' },
    { value: 'Available', label: 'Available' },
    { value: 'On Trip', label: 'On Trip' },
    { value: 'In Shop', label: 'In Shop' },
    { value: 'Retired', label: 'Retired' },
];

const SORT_OPTIONS = [
    { value: 'default', label: 'Default' },
    { value: 'az', label: 'License (A-Z)' },
    { value: 'za', label: 'License (Z-A)' },
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
];

const COLOR_MAP = {
    'Available': 'text-emerald-400',
    'On Trip': 'text-blue-400',
    'In Shop': 'text-amber-400',
    'Retired': 'text-rose-400',
};

/* ─────────────────────────────────────────────────────────
   FleetFilters Redesign: Tactical Command Strip
   ───────────────────────────────────────────────────────── */
const FleetFilters = ({ filters, onFilterChange, assetCount = 0 }) => {
    const anyActive = (
        filters.vehicleType !== 'All Types' ||
        filters.status !== 'All Status' ||
        filters.sortBy !== 'default' ||
        filters.searchQuery !== ''
    );

    const clearAll = () => {
        onFilterChange('vehicleType', 'All Types');
        onFilterChange('status', 'All Status');
        onFilterChange('sortBy', 'default');
        onFilterChange('searchQuery', '');
    };

    return (
        <div className="flex items-center justify-between gap-4 p-1.5 rounded-[1.8rem] bg-[#0f172a]/40 backdrop-blur-xl border border-white/5 shadow-22xl w-full overflow-visible no-scrollbar px-5">
            {/* ── Left Segment: Intelligence Controls ── */}
            <div className="flex items-center gap-4 flex-1">
                {/* ── Elite Search Unit ── */}
                <div className="relative group/search min-w-[200px] lg:min-w-[280px]">
                    <div className="absolute inset-0 bg-blue-500/5 rounded-2xl blur-xl opacity-0 group-focus-within/search:opacity-100 transition-opacity duration-500" />
                    <div className="relative flex items-center bg-white/[0.03] border border-white/5 group-focus-within/search:border-blue-500/30 rounded-2xl px-4 py-2.5 transition-all duration-300">
                        <Search size={14} className="text-slate-500 group-focus-within/search:text-blue-400 transition-colors" />
                        <input
                            type="text"
                            value={filters.searchQuery || ''}
                            onChange={(e) => onFilterChange('searchQuery', e.target.value)}
                            placeholder="SEARCH ASSET ID..."
                            className="bg-transparent border-none outline-none text-[10px] font-black uppercase tracking-[0.2em] text-white placeholder:text-slate-600 ml-3 w-full"
                        />
                    </div>
                </div>

                {/* ── Dropdowns ── */}
                <TacticalDropdown
                    icon={Truck}
                    options={TYPE_OPTIONS}
                    value={filters.vehicleType}
                    defaultVal="All Types"
                    onChange={(v) => onFilterChange('vehicleType', v)}
                    className="!py-0"
                />

                <TacticalDropdown
                    icon={TrendingUp}
                    options={STATUS_OPTIONS}
                    value={filters.status}
                    defaultVal="All Status"
                    colorMap={COLOR_MAP}
                    onChange={(v) => onFilterChange('status', v)}
                    className="!py-0"
                />

                <TacticalDropdown
                    icon={ArrowUpDown}
                    options={SORT_OPTIONS}
                    value={filters.sortBy || 'default'}
                    defaultVal="default"
                    onChange={(v) => onFilterChange('sortBy', v)}
                    className="!py-0"
                />

                {anyActive && (
                    <button
                        onClick={clearAll}
                        className="group flex items-center gap-2 px-5 py-2.5 text-[10px] font-black text-rose-400 uppercase tracking-widest
                            hover:text-rose-300 transition-all active:scale-95
                            bg-rose-500/5 border border-rose-500/20 rounded-2xl whitespace-nowrap"
                    >
                        <X size={13} className="group-hover:rotate-90 transition-transform" />
                        Reset
                    </button>
                )}
            </div>

            {/* ── Right Segment: Live Stats ── */}
            <div className="flex items-center gap-3 px-6 py-2.5 bg-white/[0.03] border border-white/5 rounded-2xl min-w-max ml-4">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Active Assets</span>
                <span className="text-sm font-black text-blue-400 tabular-nums">{assetCount}</span>
            </div>
        </div>
    );
};

export default memo(FleetFilters);
