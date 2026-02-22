import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLE_DASHBOARD } from '../../utils/constants';

const LoginForm = ({ onSwitchToRegister, onForgotPassword }) => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPass, setShowPass] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        const e = {};
        if (!form.email) e.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address';
        if (!form.password) e.password = 'Password is required';
        else if (form.password.length < 6) e.password = 'Min 6 characters required';
        return e;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
        setErrors((p) => ({ ...p, [name]: '' }));
        setApiError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setLoading(true);
        try {
            const user = await login(form.email, form.password);
            navigate(ROLE_DASHBOARD[user.role] || '/dashboard', { replace: true });
        } catch (err) {
            setApiError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="mb-6">
                <h2 className="text-2xl font-black text-white tracking-tight">Welcome Back</h2>
                <p className="text-slate-400 mt-1 text-sm font-medium">Continue your logistics journey with FleetFlow</p>
            </div>

            {apiError && (
                <div className="mb-4 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-shake">
                    {apiError}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Email */}
                <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1" htmlFor="login-email">
                        Fleet ID / Email
                    </label>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail size={16} className="text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                        </div>
                        <input
                            id="login-email" type="email" name="email"
                            value={form.email} onChange={handleChange}
                            placeholder="you@company.com"
                            className={`w-full bg-white/[0.03] border border-white/10 text-white text-sm rounded-xl py-3 pl-11 pr-4 outline-none transition-all focus:bg-white/[0.05] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-600 ${errors.email ? 'border-red-500/50 bg-red-500/5' : ''}`}
                            autoComplete="email"
                        />
                    </div>
                    {errors.email && <p className="text-red-400 text-[10px] font-medium ml-1">{errors.email}</p>}
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                    <div className="flex items-center justify-between mb-0.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1" htmlFor="login-password">
                            Credentials
                        </label>
                        <button type="button" onClick={onForgotPassword}
                            className="text-[10px] font-bold text-blue-400 hover:text-blue-300 transition-all hover:underline underline-offset-4 decoration-2">
                            Recovery Port
                        </button>
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Lock size={16} className="text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                        </div>
                        <input
                            id="login-password" type={showPass ? 'text' : 'password'} name="password"
                            value={form.password} onChange={handleChange}
                            placeholder="••••••••"
                            className={`w-full bg-white/[0.03] border border-white/10 text-white text-sm rounded-xl py-3 pl-11 pr-11 outline-none transition-all focus:bg-white/[0.05] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-600 ${errors.password ? 'border-red-500/50 bg-red-500/5' : ''}`}
                            autoComplete="current-password"
                        />
                        <button type="button" onClick={() => setShowPass((p) => !p)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                            aria-label={showPass ? 'Hide password' : 'Show password'}>
                            {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                    {errors.password && <p className="text-red-400 text-[10px] font-medium ml-1">{errors.password}</p>}
                </div>

                {/* Submit */}
                <div className="pt-2">
                    <button type="submit" disabled={loading}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group text-sm">
                        {loading
                            ? <><Loader2 size={16} className="animate-spin" /> Authenticating...</>
                            : <>Access Dashboard <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></>}
                    </button>
                </div>
            </form>

            <div className="mt-10 pt-8 border-t border-white/5 text-center px-4">
                <p className="text-sm text-slate-500 font-medium">
                    New to the fleet?{' '}
                    <button onClick={onSwitchToRegister}
                        className="text-blue-400 hover:text-blue-300 font-bold transition-all hover:underline underline-offset-4 decoration-2">
                        Initialize Enrollment
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginForm;
