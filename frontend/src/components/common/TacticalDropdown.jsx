import { useState, useRef, useEffect, memo } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown } from 'lucide-react';

/**
 * TacticalDropdown — High-performance, glassy dropdown for V3.0 interfaces.
 * Uses React Portal for unclipped visibility in scrolling/overflow-hidden containers.
 */
const TacticalDropdown = ({
    icon: Icon,
    options,
    value,
    onChange,
    defaultVal,
    colorMap,
    heading,
    className = ""
}) => {
    const [open, setOpen] = useState(false);
    const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
    const triggerRef = useRef(null);
    const dropdownRef = useRef(null);

    // Resolve display label for current value
    const currentLabel = (() => {
        const match = options.find(o => (typeof o === 'object' ? o.value : o) === value);
        return match ? (typeof match === 'object' ? match.label : match) : value;
    })();

    const isActive = value !== defaultVal;

    // Handle positioning and backdrop clicks
    useEffect(() => {
        if (open && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            setCoords({
                top: rect.bottom + window.scrollY,
                left: rect.left + window.scrollX,
                width: Math.max(rect.width, 224) // min-w-56 (224px)
            });
        }

        const handler = (e) => {
            if (triggerRef.current?.contains(e.target)) return;
            if (dropdownRef.current?.contains(e.target)) return;
            setOpen(false);
        };

        if (open) {
            document.addEventListener('mousedown', handler);
            window.addEventListener('scroll', () => setOpen(false), { passive: true });
            window.addEventListener('resize', () => setOpen(false));
        }

        return () => {
            document.removeEventListener('mousedown', handler);
            window.removeEventListener('scroll', () => setOpen(false));
            window.removeEventListener('resize', () => setOpen(false));
        };
    }, [open]);

    return (
        <div className={`relative ${className}`} ref={triggerRef}>
            <button
                onClick={() => setOpen(v => !v)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl border text-[11px] font-black uppercase tracking-widest transition-all active:scale-[0.97] outline-none
                    ${isActive
                        ? 'bg-blue-500/10 border-blue-500/30 text-white shadow-[0_0_20px_rgba(59,130,246,0.12)]'
                        : 'bg-white/[0.03] border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                    }`}
            >
                {Icon && <Icon size={14} className={isActive ? 'text-blue-400' : 'text-slate-500'} />}
                <span className="whitespace-nowrap">{currentLabel}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />}
                <ChevronDown size={14} className={`text-slate-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && createPortal(
                <>
                    {/* Fixed Backdrop for Portal interaction */}
                    <div className="fixed inset-0 z-[9998]" onClick={() => setOpen(false)} />

                    {/* Absolute Dropdown via Portal */}
                    <div
                        ref={dropdownRef}
                        style={{
                            position: 'absolute',
                            top: `${coords.top + 8}px`,
                            left: `${coords.left}px`,
                            minWidth: `${coords.width}px`
                        }}
                        className="w-56 bg-[#0a0f1e]/95 backdrop-blur-2xl border border-white/10 rounded-[1.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] py-2.5 z-[9999] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                    >
                        {heading && (
                            <p className="px-5 pt-1.5 pb-2.5 text-[10px] font-black text-slate-600 uppercase tracking-[0.25em] border-b border-white/5 mb-1.5">
                                {heading}
                            </p>
                        )}
                        <div className="px-2 space-y-1">
                            {options.map((opt) => {
                                const optValue = typeof opt === 'object' ? opt.value : opt;
                                const optLabel = typeof opt === 'object' ? opt.label : opt;
                                const isSelected = value === optValue;
                                const optColor = colorMap?.[optLabel];

                                return (
                                    <button
                                        key={optValue}
                                        onClick={() => { onChange(optValue); setOpen(false); }}
                                        className={`w-full text-left px-4 py-3 rounded-xl text-[11px] font-bold transition-all flex items-center justify-between gap-3
                                            ${isSelected
                                                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20 shadow-[inset_0_0_12px_rgba(59,130,246,0.1)]'
                                                : `${optColor || 'text-slate-400'} hover:bg-white/5 hover:text-white border border-transparent`
                                            }`}
                                    >
                                        <span className="uppercase tracking-widest">{optLabel}</span>
                                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>,
                document.body
            )}
        </div>
    );
};

export default memo(TacticalDropdown);
