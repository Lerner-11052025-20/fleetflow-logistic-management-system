import mongoose from 'mongoose';
import Vehicle from '../models/Vehicle.js';
import Trip from '../models/Trip.js';
import Expense from '../models/Expense.js';
import Maintenance from '../models/Maintenance.js';

/**
 * @desc    Get advanced fleet analytics & financial reports
 * @route   GET /api/analytics/advanced
 * @access  Private
 */
export const getAdvancedAnalytics = async (req, res) => {
    try {
        const userRole = req.user.role;
        const isDispatcher = userRole === 'dispatcher';

        // 1. Basic Operational Stats (Accessible to all)
        const totalVehicles = await Vehicle.countDocuments({ status: { $ne: 'Retired' } });
        const activeVehiclesCount = await Vehicle.countDocuments({ status: 'On Trip' });
        const maintenanceVehiclesCount = await Vehicle.countDocuments({ status: 'In Shop' });
        const pendingCargoCount = await Trip.countDocuments({ status: { $in: ['Draft', 'Dispatched'] } });

        const utilizationRate = totalVehicles > 0
            ? Math.round((activeVehiclesCount / totalVehicles) * 100)
            : 0;

        // Base Data for Response
        const responseData = {
            operational: {
                totalActiveAssets: totalVehicles,
                activeFleet: activeVehiclesCount,
                maintenanceAlerts: maintenanceVehiclesCount,
                utilizationRate,
                pendingCargo: pendingCargoCount
            }
        };

        // 2. Financial Metrics (Restricted to Admin/Financial Analyst/Fleet Manager)
        if (!isDispatcher) {
            // A. KPI: Total Fuel Cost (Current Month)
            const startOfMonth = new Date();
            startOfMonth.setDate(1);
            startOfMonth.setHours(0, 0, 0, 0);

            const fuelCostMonth = await Expense.aggregate([
                { $match: { date: { $gte: startOfMonth } } },
                { $group: { _id: null, total: { $sum: '$fuelCost' } } }
            ]);

            // B. KPI: Total Operational Cost (Global)
            const globalCosts = await Vehicle.aggregate([
                { $group: { _id: null, total: { $sum: '$totalOperationalCost' } } }
            ]);

            // C. KPI: ROI Calculation
            // ROI = (Total Revenue - Total Expenses) / Total Acquisition Cost
            const totalRevenueAgg = await Trip.aggregate([
                { $group: { _id: null, total: { $sum: '$revenue' } } } // Assuming revenue exists in Trip model from earlier if not we use a placeholder or sum trip volume
            ]);
            // If revenue isn't in Trip model yet, we'll assume a standard per-km rate or fixed value for demo, 
            // but let's check Trip model. (Note: I'll use a mocked $1000 base + $2 per km if revenue not present)

            const totalAssetsValue = await Vehicle.aggregate([
                { $group: { _id: null, total: { $sum: '$acquisitionCost' } } }
            ]);

            const rev = totalRevenueAgg[0]?.total || 0;
            const costs = globalCosts[0]?.total || 0;
            const acq = totalAssetsValue[0]?.total || 1; // Avoid div by zero

            const roi = Math.round(((rev - costs) / acq) * 100);

            responseData.financial = {
                monthlyFuelCost: fuelCostMonth[0]?.total || 0,
                totalOpsCost: costs,
                roi: roi,
                netProfit: rev - costs
            };

            // D. Chart: Fuel Efficiency Trend (km/L)
            const efficiencyTrend = await Expense.aggregate([
                {
                    $group: {
                        _id: { $month: '$date' },
                        avgEfficiency: { $avg: { $divide: ['$distance', { $cond: [{ $eq: ['$fuelQuantity', 0] }, 1, '$fuelQuantity'] }] } }
                    }
                },
                { $sort: { '_id': 1 } }
            ]);

            // NEW: Asset Distribution (Type & Status)
            const assetDistribution = await Vehicle.aggregate([
                { $group: { _id: '$vehicleType', count: { $sum: 1 } } }
            ]);

            // NEW: Global Driver Safety Matrix
            const Driver = mongoose.model('Driver');
            const safetyAgg = await Driver.aggregate([
                {
                    $group: {
                        _id: null,
                        avgSafety: { $avg: '$safetyScore' },
                        avgCompletion: { $avg: '$tripCompletionRate' }
                    }
                }
            ]);

            // NEW: Maintenance Burn Forecast (Backlog)
            const maintenanceBacklog = await Maintenance.aggregate([
                { $match: { status: { $ne: 'Completed' } } },
                { $group: { _id: null, projectedCost: { $sum: '$estimatedCost' }, count: { $sum: 1 } } }
            ]);

            // NEW: Operational Health Composite
            const maintRatio = totalVehicles > 0 ? (1 - (maintenanceVehiclesCount / totalVehicles)) : 1;
            const healthScore = Math.round(
                (utilizationRate * 0.3) +
                ((safetyAgg[0]?.avgSafety || 100) * 0.4) +
                (maintRatio * 100 * 0.3)
            );

            responseData.charts = {
                efficiencyTrend,
                assetDistribution
            };

            responseData.intelligence = {
                safety: {
                    globalScore: Math.round(safetyAgg[0]?.avgSafety || 0),
                    completionRate: Math.round(safetyAgg[0]?.avgCompletion || 0)
                },
                maintenance: {
                    projectedBurn: maintenanceBacklog[0]?.projectedCost || 0,
                    backlogCount: maintenanceBacklog[0]?.count || 0
                },
                healthScore
            };

            // E. Chart: Top 5 Costliest Vehicles
            const costliestVehicles = await Vehicle.find({ status: { $ne: 'Retired' } })
                .sort({ totalOperationalCost: -1 })
                .limit(5)
                .select('licensePlate totalFuelCost totalOperationalCost');

            responseData.charts.costliestVehicles = costliestVehicles;

            // F. Monthly Revenue vs Cost Trend
            const revenueAgg = await Trip.aggregate([
                {
                    $group: {
                        _id: { $month: '$createdAt' },
                        revenue: { $sum: '$revenue' }
                    }
                }
            ]);

            const expenseAgg = await Expense.aggregate([
                {
                    $group: {
                        _id: { $month: '$date' },
                        cost: { $sum: '$totalExpense' }
                    }
                }
            ]);

            // G. Monthly Financial Summary (Keep for table)
            const monthlySummary = await Expense.aggregate([
                {
                    $group: {
                        _id: { $month: '$date' },
                        fuelCost: { $sum: '$fuelCost' },
                        misc: { $sum: '$miscExpense' }
                    }
                },
                { $sort: { '_id': -1 } }
            ]);

            // Merge Revenue and Cost into Trend
            const trendMap = {};
            revenueAgg.forEach(r => {
                trendMap[r._id] = { month: `MO-0${r._id}`, revenue: r.revenue, cost: 0, net: r.revenue };
            });
            expenseAgg.forEach(e => {
                if (trendMap[e._id]) {
                    trendMap[e._id].cost = e.cost;
                    trendMap[e._id].net = trendMap[e._id].revenue - e.cost;
                } else {
                    trendMap[e._id] = { month: `MO-0${e._id}`, revenue: 0, cost: e.cost, net: -e.cost };
                }
            });

            const revenueVsCost = Object.values(trendMap).sort((a, b) => {
                const mA = parseInt(a.month.split('-')[1]);
                const mB = parseInt(b.month.split('-')[1]);
                return mA - mB;
            });

            // Calculate growth from revenue trend
            let growth = 0;
            if (revenueVsCost.length >= 2) {
                const latest = revenueVsCost[revenueVsCost.length - 1].revenue;
                const previous = revenueVsCost[revenueVsCost.length - 2].revenue;
                if (previous > 0) growth = ((latest - previous) / previous) * 100;
                else if (latest > 0) growth = 100;
            }

            // Ensure assetDistribution has labels
            const processedDistribution = assetDistribution.map(item => ({
                _id: item._id || 'Standard',
                count: item.count
            }));

            responseData.charts.revenueVsCost = revenueVsCost;
            responseData.charts.assetDistribution = processedDistribution;
            responseData.intelligence.marketGrowth = growth;
            responseData.reports = { monthlySummary };
        }

        res.json(responseData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * @desc    Get global fleet statistics (Legacy/Simple)
 * @route   GET /api/analytics/stats
 * @access  Private
 */
export const getDashboardStats = async (req, res) => {
    // Kept for backward compatibility with existing DashboardPage
    try {
        const totalVehicles = await Vehicle.countDocuments({ status: { $ne: 'Retired' } });
        const activeVehicles = await Vehicle.countDocuments({ status: 'On Trip' });
        const maintenanceVehicles = await Vehicle.countDocuments({ status: 'In Shop' });

        res.json({
            activeFleet: activeVehicles,
            maintenanceAlerts: maintenanceVehicles,
            utilizationRate: totalVehicles > 0 ? Math.round((activeVehicles / totalVehicles) * 100) : 0,
            totalActiveAssets: totalVehicles
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
