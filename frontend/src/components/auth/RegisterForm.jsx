import { useState, useMemo } from 'react';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLE_CONFIG, ROLE_DASHBOARD } from '../../utils/constants';
import RoleCard from './RoleCard';

// Password strength scorer (0-4)
const getPasswordStrength = (pass) => {
    if (!pass) return 0;
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
};
const STRENGTH_LABEL = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLOR = ['', 'bg-red-500', 'bg-amber-500', 'bg-blue-500', 'bg-green-500'];

const RegisterForm = ({ onSwitchToLogin }) => {
    const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '', role: '' });
    const [showPass, setShowPass] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();
    const strength = useMemo(() => getPasswordStrength(form.password), [form.password]);

    const validate = () => {
        const e = {};
        if (!form.fullName.trim()) e.fullName = 'Full name is required';
        if (!form.email) e.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
        if (!form.password) e.password = 'Password is required';
        else if (form.password.length < 6) e.password = 'Min 6 characters';
        if (!form.confirmPassword) e.confirmPassword = 'Please confirm password';
        else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
        if (!form.role) e.role = 'Please select your role';
        return e;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
        setErrors((p) => ({ ...p, [name]: '' }));
        setApiError('');
    };

    const handleRoleSelect = (roleId) => {
        setForm((p) => ({ ...p, role: roleId }));
        setErrors((p) => ({ ...p, role: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setLoading(true);
        try {
            const user = await register({ fullName: form.fullName.trim(), email: form.email, password: form.password, role: form.role });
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
                <h2 className="text-2xl font-black text-white tracking-tight">Create Account</h2>
                <p className="text-slate-400 mt-1 text-sm font-medium">Join FleetFlow — the intelligence engine for modern logistics</p>
            </div>

            {apiError && (
                <div className="mb-4 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-shake">
                    {apiError}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1" htmlFor="reg-name">Full Name</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User size={16} className="text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                            </div>
                            <input id="reg-name" type="text" name="fullName" value={form.fullName} onChange={handleChange}
                                placeholder="John Smith"
                                className={`w-full bg-white/[0.03] border border-white/10 text-white text-sm rounded-xl py-2.5 pl-11 pr-4 outline-none transition-all focus:bg-white/[0.05] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-600 ${errors.fullName ? 'border-red-500/50 bg-red-500/5' : ''}`}
                                autoComplete="name" />
                        </div>
                        {errors.fullName && <p className="text-red-400 text-[10px] font-medium ml-1">{errors.fullName}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1" htmlFor="reg-email">Email Address</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Mail size={16} className="text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                            </div>
                            <input id="reg-email" type="email" name="email" value={form.email} onChange={handleChange}
                                placeholder="you@company.com"
                                className={`w-full bg-white/[0.03] border border-white/10 text-white text-sm rounded-xl py-2.5 pl-11 pr-4 outline-none transition-all focus:bg-white/[0.05] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-600 ${errors.email ? 'border-red-500/50 bg-red-500/5' : ''}`}
                                autoComplete="email" />
                        </div>
                        {errors.email && <p className="text-red-400 text-[10px] font-medium ml-1">{errors.email}</p>}
                    </div>
                </div>

                {/* Password Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Password */}
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1" htmlFor="reg-pass">Password</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock size={16} className="text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                            </div>
                            <input id="reg-pass" type={showPass ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange}
                                placeholder="••••••••"
                                className={`w-full bg-white/[0.03] border border-white/10 text-white text-sm rounded-xl py-2.5 pl-11 pr-11 outline-none transition-all focus:bg-white/[0.05] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-600 ${errors.password ? 'border-red-500/50 bg-red-500/5' : ''}`}
                                autoComplete="new-password" />
                            <button type="button" onClick={() => setShowPass((p) => !p)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                        {errors.password && <p className="text-red-400 text-[10px] font-medium ml-1">{errors.password}</p>}
                        {/* Strength bar */}
                        {form.password && (
                            <div className="px-1 pt-1">
                                <div className="flex gap-1 h-0.5">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className={`flex-1 rounded-full transition-all duration-500 ${i <= strength ? STRENGTH_COLOR[strength] : 'bg-white/5'}`} />
                                    ))}
                                </div>
                                <p className="text-[9px] font-bold text-slate-500 mt-1 uppercase tracking-wider">
                                    Status: <span className={`${strength > 2 ? 'text-green-400' : 'text-amber-400'}`}>{STRENGTH_LABEL[strength]}</span>
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1" htmlFor="reg-confirm">Confirm Password</label>
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock size={16} className="text-slate-500 group-focus-within:text-blue-500 transition-colors" />
                            </div>
                            <input id="reg-confirm" type={showConfirm ? 'text' : 'password'} name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
                                placeholder="••••••••"
                                className={`w-full bg-white/[0.03] border border-white/10 text-white text-sm rounded-xl py-2.5 pl-11 pr-11 outline-none transition-all focus:bg-white/[0.05] focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 placeholder:text-slate-600 ${errors.confirmPassword ? 'border-red-500/50 bg-red-500/5' : ''}`}
                                autoComplete="new-password" />
                            {form.confirmPassword && form.password === form.confirmPassword
                                ? <CheckCircle size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400 animate-pulse" />
                                : <button type="button" onClick={() => setShowConfirm((p) => !p)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>}
                        </div>
                        {errors.confirmPassword && <p className="text-red-400 text-[10px] font-medium ml-1">{errors.confirmPassword}</p>}
                    </div>
                </div>

                {/* Role Selector */}
                <div className="space-y-2 pt-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Privilege Level</label>
                    <div className="grid grid-cols-1 gap-2.5">
                        {ROLE_CONFIG.map((role) => (
                            <RoleCard key={role.id} role={role} selected={form.role === role.id} onSelect={handleRoleSelect} />
                        ))}
                    </div>
                    {errors.role && <p className="text-red-400 text-[10px] font-medium ml-1">{errors.role}</p>}
                </div>

                {/* Submit */}
                <div className="pt-4">
                    <button type="submit" disabled={loading}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group">
                        {loading
                            ? <><Loader2 size={18} className="animate-spin" /> Finalizing Profiles...</>
                            : <>Initialize Account <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>}
                    </button>
                </div>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5 text-center px-4">
                <p className="text-sm text-slate-500 font-medium">
                    Fleet personnel?{' '}
                    <button onClick={onSwitchToLogin} className="text-blue-400 hover:text-blue-300 font-bold transition-all hover:underline underline-offset-4 decoration-2">
                        Access Mission Control
                    </button>
                </p>
            </div>
        </div>
    );
};

export default RegisterForm;
