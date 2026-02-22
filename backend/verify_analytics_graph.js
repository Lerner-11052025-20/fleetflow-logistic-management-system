import fetch from 'node-fetch'; // Fallback if node version < 18, but usually not needed in node 18+
// Actually, let's just use global fetch if available, or https for safety.
// Since verify_api.js uses axios, I'll try to find where it's installed.

async function verifyAnalytics() {
    const API_URL = 'https://fleetflow-logistic-management-system.onrender.com/api';

    try {
        console.log("1. Registering/Login as admin...");
        // Use a fixed email for verification to avoid bloat
        const email = `admin_verify@test.com`;
        const regRes = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                fullName: 'Verify Admin',
                email,
                password: 'Password123!',
                role: 'admin'
            })
        });

        let data = await regRes.json();
        let token = data.token;

        if (!token) {
            console.log("Login instead...");
            const loginRes = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password: 'Password123!' })
            });
            data = await loginRes.json();
            token = data.token;
        }

        if (!token) throw new Error("Could not get auth token");

        console.log("2. Fetching advanced analytics...");
        const res = await fetch(`${API_URL}/analytics/advanced`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const analytics = await res.json();

        if (analytics.charts && analytics.charts.revenueVsCost) {
            console.log("SUCCESS: charts.revenueVsCost found!");
            console.log("Data sample:", JSON.stringify(analytics.charts.revenueVsCost, null, 2));

            const firstItem = analytics.charts.revenueVsCost[0];
            if (firstItem && 'month' in firstItem && 'revenue' in firstItem && 'cost' in firstItem && 'net' in firstItem) {
                console.log("VERIFIED: Data structure is correct.");
            } else if (analytics.charts.revenueVsCost.length === 0) {
                console.log("INFO: revenueVsCost is empty (no data in DB), but structure exists.");
            } else {
                console.log("FAILURE: Data structure is missing keys.");
            }
        } else {
            console.log("FAILURE: charts.revenueVsCost NOT found!");
        }

    } catch (err) {
        console.error("ERROR:", err.message);
    }
}

verifyAnalytics();
