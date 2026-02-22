const StatusPill = ({ status, className = '' }) => {
    const getStyles = () => {
        switch (status?.toLowerCase()) {
            // ── Green: truly available / idle
            case 'available':
                return 'text-emerald-300 bg-emerald-500/15 border-emerald-400/40 shadow-[0_0_10px_rgba(52,211,153,0.15)]';

            // ── Blue: active movement / on duty
            case 'on trip':
            case 'active':
            case 'on duty':
                return 'text-blue-300 bg-blue-500/15 border-blue-400/40 shadow-[0_0_10px_rgba(96,165,250,0.15)]';

            // ── Amber: scheduled / dispatched / pending
            case 'dispatched':
            case 'scheduled':
            case 'pending':
                return 'text-amber-300 bg-amber-500/15 border-amber-400/40 shadow-[0_0_10px_rgba(251,191,36,0.15)]';

            // ── Rose: in shop / maintenance / suspended
            case 'in shop':
            case 'maintenance':
            case 'suspended':
                return 'text-rose-300 bg-rose-500/15 border-rose-400/40 shadow-[0_0_10px_rgba(251,113,133,0.15)]';

            // ── Slate: off duty / draft
            case 'draft':
            case 'off duty':
                return 'text-slate-300 bg-white/5 border-white/15';

            // ── Orange: warning / critical
            case 'warning':
            case 'critical':
                return 'text-orange-300 bg-orange-500/15 border-orange-400/40 shadow-[0_0_10px_rgba(251,146,60,0.15)]';

            default:
                return 'text-slate-300 bg-white/5 border-white/15';
        }
    };

    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[9px] font-black border ${getStyles()} ${className} uppercase tracking-[0.12em] backdrop-blur-md`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current mr-2 animate-pulse" />
            {status}
        </span>
    );
};

export default StatusPill;
