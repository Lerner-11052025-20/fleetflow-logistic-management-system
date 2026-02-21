const StatusPill = ({ status, className = '' }) => {
    const getStyles = () => {
        switch (status?.toLowerCase()) {
            case 'on trip':
            case 'active':
            case 'available':
            case 'on duty':
                return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
            case 'in shop':
            case 'maintenance':
            case 'pending':
            case 'suspended':
                return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
            case 'draft':
            case 'off duty':
                return 'text-slate-400 bg-white/5 border-white/10';
            case 'dispatched':
            case 'scheduled':
                return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
            case 'warning':
            case 'critical':
                return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
            default:
                return 'text-slate-400 bg-white/5 border-white/10';
        }
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStyles()} ${className} uppercase tracking-wider`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse"></span>
            {status}
        </span>
    );
};

export default StatusPill;
