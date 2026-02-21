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
        <div className="animate-fade-in-up">
            <div className="mb-5">
                <h2 className="text-2xl font-bold text-white">Create Account</h2>
                <p className="text-slate-400 mt-1 text-sm">Join FleetFlow — manage your fleet smarter</p>
            </div>

            {apiError && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
                    {apiError}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                {/* Full Name */}
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5" htmlFor="reg-name">Full Name</label>
                    <div className="relative">
                        <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                        <input id="reg-name" type="text" name="fullName" value={form.fullName} onChange={handleChange}
                            placeholder="John Smith"
                            className={`input-field pl-10 pr-4 py-2.5 rounded-lg text-sm ${errors.fullName ? 'error' : ''}`}
                            autoComplete="name" />
                    </div>
                    {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5" htmlFor="reg-email">Email Address</label>
                    <div className="relative">
                        <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                        <input id="reg-email" type="email" name="email" value={form.email} onChange={handleChange}
                            placeholder="you@company.com"
                            className={`input-field pl-10 pr-4 py-2.5 rounded-lg text-sm ${errors.email ? 'error' : ''}`}
                            autoComplete="email" />
                    </div>
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Password */}
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5" htmlFor="reg-pass">Password</label>
                    <div className="relative">
                        <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                        <input id="reg-pass" type={showPass ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange}
                            placeholder="Min 6 characters"
                            className={`input-field pl-10 pr-10 py-2.5 rounded-lg text-sm ${errors.password ? 'error' : ''}`}
                            autoComplete="new-password" />
                        <button type="button" onClick={() => setShowPass((p) => !p)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                            {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                    </div>
                    {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                    {/* Strength bar */}
                    {form.password && (
                        <div className="mt-2">
                            <div className="flex gap-1">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? STRENGTH_COLOR[strength] : 'bg-slate-700'}`} />
                                ))}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Strength: <span className="font-medium">{STRENGTH_LABEL[strength]}</span></p>
                        </div>
                    )}
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5" htmlFor="reg-confirm">Confirm Password</label>
                    <div className="relative">
                        <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                        <input id="reg-confirm" type={showConfirm ? 'text' : 'password'} name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
                            placeholder="Re-enter password"
                            className={`input-field pl-10 pr-10 py-2.5 rounded-lg text-sm ${errors.confirmPassword ? 'error' : ''}`}
                            autoComplete="new-password" />
                        {form.confirmPassword && form.password === form.confirmPassword
                            ? <CheckCircle size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-400" />
                            : <button type="button" onClick={() => setShowConfirm((p) => !p)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                                {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>}
                    </div>
                    {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword}</p>}
                </div>

                {/* Role Selector */}
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-2">Select Your Role</label>
                    <div className="space-y-2">
                        {ROLE_CONFIG.map((role) => (
                            <RoleCard key={role.id} role={role} selected={form.role === role.id} onSelect={handleRoleSelect} />
                        ))}
                    </div>
                    {errors.role && <p className="text-red-400 text-xs mt-1">{errors.role}</p>}
                </div>

                {/* Submit */}
                <button type="submit" disabled={loading}
                    className="btn-primary w-full py-2.5 rounded-lg text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                    {loading
                        ? <><Loader2 size={15} className="animate-spin" /> Creating Account...</>
                        : <>Create Account <ArrowRight size={15} /></>}
                </button>
            </form>

            <p className="text-center text-sm text-slate-500 mt-4">
                Already have an account?{' '}
                <button onClick={onSwitchToLogin} className="text-blue-400 hover:text-blue-300 font-medium transition-colors">
                    Sign in
                </button>
            </p>
        </div>
    );
};

export default RegisterForm;
