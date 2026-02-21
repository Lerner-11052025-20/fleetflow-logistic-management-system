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
            <div className="text-center py-8 animate-fade-in-up">
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={30} className="text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Check Your Email</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                    If an account exists for <span className="text-white font-medium">{email}</span>,<br />
                    we've sent password reset instructions.
                </p>
                <button onClick={onBack}
                    className="text-blue-400 hover:text-blue-300 text-sm flex items-center gap-2 mx-auto transition-colors">
                    <ArrowLeft size={15} /> Back to Sign In
                </button>
            </div>
        );
    }

    return (
        <div className="animate-fade-in-up">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-slate-300 text-sm mb-6 transition-colors">
                <ArrowLeft size={15} /> Back to Sign In
            </button>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">Forgot Password?</h2>
                <p className="text-slate-400 mt-1 text-sm">Enter your email and we'll send reset instructions.</p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4">
                    <label className="block text-xs font-medium text-slate-400 mb-1.5" htmlFor="forgot-email">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                        <input
                            id="forgot-email" type="email" value={email}
                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                            placeholder="you@company.com"
                            className={`input-field pl-10 pr-4 py-2.5 rounded-lg text-sm ${error ? 'error' : ''}`}
                            autoComplete="email"
                        />
                    </div>
                    {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
                </div>

                <button type="submit" disabled={loading}
                    className="btn-primary w-full py-2.5 rounded-lg text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                    {loading ? <><Loader2 size={15} className="animate-spin" /> Sending...</> : 'Send Reset Instructions'}
                </button>
            </form>
        </div>
    );
};

export default ForgotPasswordForm;
