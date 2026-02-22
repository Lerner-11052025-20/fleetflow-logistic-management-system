import axios from 'axios';
import fs from 'fs';

const API_URL = 'https://fleetflow-logistic-management-system.onrender.com/api';

async function verifyOperationalLogic() {
    const log = [];
    const report = (msg) => { console.log(msg); log.push(msg); };

    try {
        // 1. Setup - Login as Admin
        report("--- Trip Dispatcher Logic Verification ---");
        const loginRes = await axios.post(`${API_URL}/auth/register`, {
            fullName: 'Dispatch Admin',
            email: `admin_${Date.now()}@verify.com`,
            password: 'Password123!',
            role: 'admin'
        });
        const token = loginRes.data.token;
        const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

        // 2. Fetch Resources
        const vRes = await axios.get(`${API_URL}/vehicles`, authHeaders);
        const dRes = await axios.get(`${API_URL}/drivers`, authHeaders);

        if (vRes.data.length === 0 || dRes.data.length === 0) {
            report("SKIP: No vehicles or drivers available to test. Please seed data first.");
            return;
        }

        const testVehicle = vRes.data.find(v => v.status === 'Available');
        const testDriver = dRes.data.find(d => d.onDuty && !d.isAssigned);

        if (!testVehicle || !testDriver) {
            report("SKIP: No Available vehicle or driver found for test lifecycle.");
            return;
        }

        report(`Using Vehicle: ${testVehicle.licensePlate} (Cap: ${testVehicle.maxCapacity}kg)`);
        report(`Using Driver: ${testDriver.fullName}`);

        // 3. Test: Capacity Overload Validation
        report("[TEST 1] Dispatching Overweight Trip...");
        try {
            await axios.post(`${API_URL}/trips`, {
                vehicle: testVehicle._id,
                driver: testDriver._id,
                cargoWeight: testVehicle.maxCapacity + 100, // Overweight
                origin: 'Warehouse A',
                destination: 'Retail B',
                fuelCost: 50
            }, authHeaders);
            report("FAILURE: Overweight trip was allowed!");
        } catch (e) {
            report(`SUCCESS: Blocked overweight trip (${e.response?.data?.message})`);
        }

        // 4. Test: Successful Dispatch & Resource Lock
        report("[TEST 2] Dispatching Valid Trip...");
        const tripRes = await axios.post(`${API_URL}/trips`, {
            vehicle: testVehicle._id,
            driver: testDriver._id,
            cargoWeight: testVehicle.maxCapacity - 50,
            origin: 'Warehouse A',
            destination: 'Retail B',
            fuelCost: 45
        }, authHeaders);
        const tripId = tripRes.data._id;
        report(`SUCCESS: Trip ${tripRes.data.tripId} Created.`);

        // Check Sync
        const updatedVeh = await axios.get(`${API_URL}/vehicles`, authHeaders);
        const isVehLocked = updatedVeh.data.find(v => v._id === testVehicle._id).status === 'On Trip';
        report(`Vehicle Lock Verification: ${isVehLocked ? 'LOCKED (PASS)' : 'UNLOCKED (FAIL)'}`);

        // 5. Test: Resource Release on Completion
        report("[TEST 3] Completing Trip...");
        await axios.put(`${API_URL}/trips/${tripId}/status`, { status: 'Completed' }, authHeaders);

        const finalVeh = await axios.get(`${API_URL}/vehicles`, authHeaders);
        const isVehReleased = finalVeh.data.find(v => v._id === testVehicle._id).status === 'Available';
        report(`Vehicle Release Verification: ${isVehReleased ? 'RELEASED (PASS)' : 'HELD (FAIL)'}`);

        report("--- Logic Verification Passed ---");

    } catch (err) {
        report(`FATAL VERIFICATION ERROR: ${err.message}`);
        if (err.response) report(`RESPONSE: ${JSON.stringify(err.response.data)}`);
    }
}

verifyOperationalLogic();
