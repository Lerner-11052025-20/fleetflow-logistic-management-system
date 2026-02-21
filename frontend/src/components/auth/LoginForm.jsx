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
        <div className="animate-fade-in-up">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">Welcome back</h2>
                <p className="text-slate-400 mt-1 text-sm">Sign in to your FleetFlow account</p>
            </div>

            {apiError && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
                    {apiError}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Email */}
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5" htmlFor="login-email">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                        <input
                            id="login-email" type="email" name="email"
                            value={form.email} onChange={handleChange}
                            placeholder="you@company.com"
                            className={`input-field pl-10 pr-4 py-2.5 rounded-lg text-sm ${errors.email ? 'error' : ''}`}
                            autoComplete="email"
                        />
                    </div>
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Password */}
                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-medium text-slate-400" htmlFor="login-password">Password</label>
                        <button type="button" onClick={onForgotPassword}
                            className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
                            Forgot password?
                        </button>
                    </div>
                    <div className="relative">
                        <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                        <input
                            id="login-password" type={showPass ? 'text' : 'password'} name="password"
                            value={form.password} onChange={handleChange}
                            placeholder="••••••••"
                            className={`input-field pl-10 pr-10 py-2.5 rounded-lg text-sm ${errors.password ? 'error' : ''}`}
                            autoComplete="current-password"
                        />
                        <button type="button" onClick={() => setShowPass((p) => !p)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                            aria-label={showPass ? 'Hide password' : 'Show password'}>
                            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                    </div>
                    {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                </div>

                {/* Submit */}
                <button type="submit" disabled={loading}
                    className="btn-primary w-full py-2.5 rounded-lg text-sm font-semibold text-white flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
                    {loading
                        ? <><Loader2 size={15} className="animate-spin" /> Signing in...</>
                        : <>Sign In <ArrowRight size={15} /></>}
                </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-6">
                Don't have an account?{' '}
                <button onClick={onSwitchToRegister}
                    className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                    Create account
                </button>
            </p>
        </div>
    );
};

export default LoginForm;
