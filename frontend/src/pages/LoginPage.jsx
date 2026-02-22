import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm';

const LoginPage = ({ initialView = 'login' }) => {
    // view: 'login' | 'register' | 'forgot'
    const [view, setView] = useState(initialView);
    const navigate = useNavigate();

    // Sync state with route prop (e.g. when navigating from /login to /register)
    useEffect(() => {
        setView(initialView);
    }, [initialView]);

    const handleSwitchToRegister = () => navigate('/register');
    const handleSwitchToLogin = () => navigate('/login');

    return (
        <AuthLayout>
            {view === 'login' && (
                <LoginForm
                    onSwitchToRegister={handleSwitchToRegister}
                    onForgotPassword={() => setView('forgot')}
                />
            )}

            {view === 'register' && (
                <RegisterForm onSwitchToLogin={handleSwitchToLogin} />
            )}

            {view === 'forgot' && (
                <ForgotPasswordForm onBack={() => setView('login')} />
            )}
        </AuthLayout>
    );
};

export default LoginPage;
