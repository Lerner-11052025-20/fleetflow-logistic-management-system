import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ICONS = {
    success: CheckCircle2,
    error: AlertCircle,
    info: Info,
};

const STYLES = {
    success: {
        border: 'border-emerald-500/30',
        text: 'text-emerald-400',
        bar: 'bg-emerald-500',
        glow: 'shadow-[0_0_32px_rgba(52,211,153,0.18)]',
    },
    error: {
        border: 'border-rose-500/30',
        text: 'text-rose-400',
        bar: 'bg-rose-500',
        glow: 'shadow-[0_0_32px_rgba(251,113,133,0.18)]',
    },
    info: {
        border: 'border-blue-500/30',
        text: 'text-blue-400',
        bar: 'bg-blue-500',
        glow: 'shadow-[0_0_32px_rgba(96,165,250,0.18)]',
    },
};

const ToastItem = ({ toast, onDismiss }) => {
    const style = STYLES[toast.type] || STYLES.info;
    const Icon = ICONS[toast.type] || Info;

    return (
        <div
            className={`
                relative overflow-hidden
                flex items-center gap-3
                px-5 py-3.5
                bg-[#0a0f1e]/80 backdrop-blur-2xl
                border ${style.border} ${style.glow}
                rounded-full
                animate-toast-in
                min-w-[280px] max-w-[480px]
            `}
        >
            {/* Icon */}
            <Icon size={17} className={`${style.text} shrink-0`} />

            {/* Message */}
            <span className={`text-[11px] font-black uppercase tracking-[0.15em] ${style.text} flex-1 leading-tight`}>
                {toast.msg}
            </span>

            {/* Close button */}
            <button
                onClick={() => onDismiss(toast.id)}
                className="ml-1 p-1 rounded-full text-slate-500 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            >
                <X size={13} />
            </button>

            {/* Progress bar */}
            <div className={`absolute bottom-0 left-0 h-[2px] ${style.bar} opacity-60 animate-toast-progress`} />
        </div>
    );
};

const Toast = ({ toasts, onDismiss }) => {
    if (!toasts.length) return null;

    return (
        <div className="fixed top-20 right-6 z-[10000] flex flex-col gap-2 items-end justify-start pointer-events-none px-4">
            {toasts.map(t => (
                <div key={t.id} className="pointer-events-auto">
                    <ToastItem toast={t} onDismiss={onDismiss} />
                </div>
            ))}
        </div>
    );
};

export default Toast;
