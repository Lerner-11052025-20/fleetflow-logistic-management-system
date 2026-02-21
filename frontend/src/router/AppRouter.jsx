import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import CommandCenter from '../components/dashboard/CommandCenter';
import VehiclesPage from '../pages/VehiclesPage';
import { ROLE_DASHBOARD } from '../utils/constants';

// Full-screen loader while auth restores from storage
const AppLoader = () => (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center">
        <div className="text-center">
            <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-slate-500 text-sm">Loading FleetFlow...</p>
        </div>
    </div>
);

// Redirect logged-in users away from auth page
const GuestRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <AppLoader />;
    if (user) return <Navigate to={ROLE_DASHBOARD[user.role] || '/dashboard'} replace />;
    return children;
};

// Protect routes from unauthenticated access
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <AppLoader />;
    if (!user) return <Navigate to="/login" replace />;
    return children;
};

const AppRouter = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />

            {/* Protected Layout Route */}
            <Route element={<ProtectedRoute><DashboardPage /></ProtectedRoute>}>
                <Route path="/dashboard" element={<CommandCenter />} />
                <Route path="/vehicles" element={<VehiclesPage />} />

                {/* Placeholder pages for other routes */}
                <Route path="/trips" element={<div className="text-white p-8">Trip Management - Module Coming Soon</div>} />
                <Route path="/maintenance" element={<div className="text-white p-8">Maintenance - Module Coming Soon</div>} />
                <Route path="/fuel" element={<div className="text-white p-8">Fuel Logs - Module Coming Soon</div>} />
                <Route path="/drivers" element={<div className="text-white p-8">Driver Profiles - Module Coming Soon</div>} />
                <Route path="/analytics" element={<div className="text-white p-8">Operational Analytics - Module Coming Soon</div>} />
            </Route>

            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    </BrowserRouter>
);

export default AppRouter;
