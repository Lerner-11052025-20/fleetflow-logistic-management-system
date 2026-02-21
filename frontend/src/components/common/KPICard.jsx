import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const KPICard = ({ label, value, icon: Icon, trend, trendValue, color, delay = 0 }) => {
    const [displayValue, setDisplayValue] = useState(0);

    // Simple count-up animation
    useEffect(() => {
        let start = 0;
        const duration = 1000; // 1s animation
        const increment = value / (duration / 16); // ~60fps

        const count = setInterval(() => {
            start += increment;
            if (start >= value) {
                setDisplayValue(value);
                clearInterval(count);
            } else {
                setDisplayValue(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(count);
    }, [value]);

    return (
        <div
            className="glass-card p-6 rounded-3xl group hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white" size={24} />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold ${trend === 'up' ? 'text-emerald-400 bg-emerald-500/10' : 'text-rose-400 bg-rose-500/10'}`}>
                        {trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {trendValue}
                    </div>
                )}
            </div>

            <div>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-1">{label}</p>
                <h3 className="text-3xl font-bold text-white tracking-tight">
                    {typeof value === 'number' && label.includes('%') ? `${displayValue}%` : displayValue}
                </h3>
            </div>

            {/* Background Decorative Element */}
            <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br ${color} opacity-[0.03] rounded-tl-[100px] -mr-6 -mb-6 group-hover:opacity-[0.05] transition-opacity`} />
        </div>
    );
};

export default KPICard;
