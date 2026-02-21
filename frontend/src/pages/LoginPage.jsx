import { useState } from 'react';
import AuthLayout from '../components/auth/AuthLayout';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm';

const LoginPage = () => {
    // view: 'login' | 'register' | 'forgot'
    const [view, setView] = useState('login');

    return (
        <AuthLayout>
            {view === 'login' && (
                <LoginForm
                    onSwitchToRegister={() => setView('register')}
                    onForgotPassword={() => setView('forgot')}
                />
            )}

            {view === 'register' && (
                <RegisterForm onSwitchToLogin={() => setView('login')} />
            )}

            {view === 'forgot' && (
                <ForgotPasswordForm onBack={() => setView('login')} />
            )}
        </AuthLayout>
    );
};

export default LoginPage;
