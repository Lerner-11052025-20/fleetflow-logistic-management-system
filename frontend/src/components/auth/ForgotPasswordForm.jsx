import { useState } from 'react';
import { Mail, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import { authService } from '../../services/authService';

const ForgotPasswordForm = ({ onBack }) => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Please enter a valid email address');
            return;
        }
        setLoading(true);
        setError('');
        try {
            await authService.forgotPassword(email);
        } catch {
            // Show success regardless to prevent email enumeration
        } finally {
            setLoading(false);
            setSuccess(true);
        }
    };

    if (success) {
        return (
            <div className="text-center py-6 animate-fade-in px-2">
                <div className="w-16 h-16 rounded-[1.5rem] bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6 relative group">
                    <div className="absolute inset-0 bg-green-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    <CheckCircle size={32} className="text-green-400 relative z-10" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-black text-white mb-2 tracking-tight">Signal Sent</h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed font-medium">
                    If an account exists for <span className="text-white font-bold">{email}</span>,<br />
                    we've dispatched recovery instructions.
                </p>
                <button onClick={onBack}
                    className="w-full bg-white/[0.03] border border-white/10 hover:bg-white/[0.05] hover:border-white/20 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] text-sm">
                    <ArrowLeft size={16} /> Return to Mission Control
                </button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="group flex items-center gap-2 text-slate-500 hover:text-white text-[10px] font-bold uppercase tracking-widest mb-6 transition-all">
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <ArrowLeft size={12} />
                </div>
                Return to Login
            </button>
            <div className="mb-6">
                <h2 className="text-2xl font-black text-white tracking-tight">Recovery Port</h2>
                <p className="text-slate-400 mt-1 text-sm font-medium">Enter your fleet credentials to reset your secure key.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1" htmlFor="forgot-email">
                        Fleet ID / Email
                    </label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail size={16} className="text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                        </div>
                        <input
                            id="forgot-email" type="email" value={email}
                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                            placeholder="you@company.com"
                            className={`w-full bg-white/[0.03] border border-white/10 text-white text-sm rounded-xl py-3 pl-11 pr-4 outline-none transition-all focus:bg-white/[0.05] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-600 ${error ? 'border-red-500/50 bg-red-500/5' : ''}`}
                            autoComplete="email"
                        />
                    </div>
                    {error && <p className="text-red-400 text-[10px] font-medium ml-1">{error}</p>}
                </div>

                <div className="pt-2">
                    <button type="submit" disabled={loading}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group text-sm">
                        {loading ? (
                            <><Loader2 size={16} className="animate-spin" /> Verifying ID...</>
                        ) : (
                            <>Dispatch Recovery Key <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ForgotPasswordForm;
