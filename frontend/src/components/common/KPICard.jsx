import { useState, useEffect, useRef, memo } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

/* ── easing ──────────────────────────────────────────────── */
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/* ── Shimmer skeleton ────────────────────────────────────── */
const Skeleton = ({ className = '' }) => (
    <div className={`relative overflow-hidden rounded-xl bg-white/[0.06] ${className}`}>
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
    </div>
);

/* ── KPICard ─────────────────────────────────────────────── */
const KPICard = ({ label, value, icon: Icon, trend, trendValue, color, loading = false, prefix = '', suffix = '' }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const rafRef = useRef(null);
    const prevValue = useRef(0);

    useEffect(() => {
        if (loading) return;

        const from = prevValue.current;
        const to = value ?? 0;
        prevValue.current = to;

        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        if (from === to) { setDisplayValue(to); return; }

        const duration = 1200;
        let start = null;

        const step = (ts) => {
            if (!start) start = ts;
            const elapsed = ts - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutExpo(progress);
            setDisplayValue(from + (to - from) * eased);
            if (progress < 1) rafRef.current = requestAnimationFrame(step);
        };

        rafRef.current = requestAnimationFrame(step);
        return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    }, [value, loading]);

    if (loading) {
        return (
            <div className="relative group overflow-hidden h-full">
                <div className="h-full bg-[#1e293b] border border-white/5 p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-between relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <Skeleton className="w-14 h-14 rounded-2xl" />
                        <Skeleton className="w-16 h-6 rounded-full" />
                    </div>
                    <div>
                        <Skeleton className="w-24 h-3 mb-3 rounded" />
                        <Skeleton className="w-20 h-10 rounded-lg" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="relative group overflow-hidden h-full">
            <div className={`absolute -inset-px rounded-[2rem] opacity-0 group-hover:opacity-40 transition-opacity duration-700 bg-gradient-to-br ${color} blur-3xl`} />

            <div className="h-full bg-[#1e293b] border border-white/5 p-6 rounded-[2rem] shadow-2xl flex flex-col items-start gap-6 relative z-10 transition-all duration-500 group-hover:border-white/20 group-hover:translate-y-[-4px]">
                <div className="flex justify-between items-start w-full">
                    <div className={`p-3.5 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center border border-white/10 shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                        <Icon size={20} className="text-white" />
                    </div>

                    {trend && (
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.15em]
                            ${trend === 'up' ? 'text-emerald-400 bg-emerald-400/10 border border-emerald-400/20' : 'text-rose-400 bg-rose-400/10 border border-rose-500/20'}`}>
                            {trend === 'up' ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                            {trendValue}
                        </div>
                    )}
                </div>

                <div className="space-y-1">
                    <h3 className="text-slate-500 text-[10px] font-black uppercase tracking-[0.25em] mb-1 group-hover:text-slate-300 transition-colors">
                        {label}
                    </h3>
                    <div className="flex items-baseline gap-1">
                        {prefix && <span className="text-xl font-black text-white/40 tracking-tighter mr-1">{prefix}</span>}
                        <span className="text-3xl font-black text-white tracking-tighter tabular-nums leading-none">
                            {Number.isInteger(value)
                                ? Math.round(displayValue).toLocaleString()
                                : displayValue.toFixed(1)
                            }
                        </span>
                        {suffix && <span className="text-lg font-bold text-slate-500 ml-1 tracking-tight">{suffix}</span>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(KPICard);
