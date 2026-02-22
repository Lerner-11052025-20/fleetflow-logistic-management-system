// API base URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://fleetflow-logistic-management-system.onrender.com/api';

// User Roles
export const ROLES = {
    ADMIN: 'admin',
    FLEET_MANAGER: 'fleet_manager',
    DISPATCHER: 'dispatcher',
    SAFETY_OFFICER: 'safety_officer',
    FINANCIAL_ANALYST: 'financial_analyst',
};

// Role configuration for UI rendering
export const ROLE_CONFIG = [
    {
        id: ROLES.ADMIN,
        label: 'Admin',
        icon: 'Shield',
        description: 'Full system access. Manage users and all modules.',
        gradient: 'from-rose-500 to-orange-500',
    },
    {
        id: ROLES.FLEET_MANAGER,
        label: 'Fleet Manager',
        icon: 'Truck',
        description: 'Vehicle management and maintenance tracking.',
        gradient: 'from-blue-500 to-cyan-500',
    },
    {
        id: ROLES.DISPATCHER,
        label: 'Dispatcher',
        icon: 'MapPin',
        description: 'Create trips and assign drivers and vehicles.',
        gradient: 'from-emerald-500 to-teal-500',
    },
    {
        id: ROLES.SAFETY_OFFICER,
        label: 'Safety Officer',
        icon: 'AlertTriangle',
        description: 'Driver compliance monitoring and safety scores.',
        gradient: 'from-amber-500 to-yellow-500',
    },
    {
        id: ROLES.FINANCIAL_ANALYST,
        label: 'Financial Analyst',
        icon: 'BarChart2',
        description: 'Expense tracking and financial reports.',
        gradient: 'from-purple-500 to-violet-500',
    },
];

// App routes
export const ROUTES = {
    LOGIN: '/login',
    DASHBOARD: '/dashboard',
    VEHICLES: '/vehicles',
    TRIPS: '/trips',
    MAINTENANCE: '/maintenance',
    FUEL: '/fuel',
    DRIVERS: '/drivers',
    ANALYTICS: '/analytics',
};

// Dashboard redirect per role
export const ROLE_DASHBOARD = {
    [ROLES.ADMIN]: ROUTES.DASHBOARD,
    [ROLES.FLEET_MANAGER]: ROUTES.VEHICLES,
    [ROLES.DISPATCHER]: ROUTES.TRIPS,
    [ROLES.SAFETY_OFFICER]: ROUTES.DRIVERS,
    [ROLES.FINANCIAL_ANALYST]: ROUTES.ANALYTICS,
};
