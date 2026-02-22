import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import CommandCenter from '../components/dashboard/CommandCenter';
import VehiclesPage from '../pages/VehiclesPage';
import TripsPage from '../pages/TripsPage';
import DriversPage from '../pages/DriversPage';
import MaintenancePage from '../pages/MaintenancePage';
import ExpensePage from '../pages/ExpensePage';
import AnalyticsPage from '../pages/AnalyticsPage';
import ProfilePage from '../pages/ProfilePage';
import HomePage from '../pages/HomePage';
import { ROLE_DASHBOARD } from '../utils/constants';
import { SearchProvider } from '../context/SearchContext';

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
            <Route path="/register" element={<GuestRoute><LoginPage initialView="register" /></GuestRoute>} />

            {/* Protected Layout Route */}
            <Route element={<ProtectedRoute><SearchProvider><DashboardPage /></SearchProvider></ProtectedRoute>}>
                <Route path="/dashboard" element={<CommandCenter />} />
                <Route path="/vehicles" element={<VehiclesPage />} />
                <Route path="/trips" element={<TripsPage />} />
                <Route path="/drivers" element={<DriversPage />} />

                {/* Placeholder pages for remaining routes */}
                <Route path="/maintenance" element={<MaintenancePage />} />
                <Route path="/fuel" element={<ExpensePage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
                <Route path="/profile" element={<ProfilePage />} />
            </Route>

            <Route path="/" element={<HomePage />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    </BrowserRouter>
);

export default AppRouter;
