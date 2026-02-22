import axios from 'axios';
import fs from 'fs';

const API_URL = 'https://fleetflow-logistic-management-system.onrender.com/api';
const LOG_FILE = './verification_log.txt';

async function runTests() {
    let log = `--- FleetFlow Logic Verification [${new Date().toISOString()}] ---\n\n`;

    try {
        // 1. Check Connectivity
        log += "[1] Checking API Root... ";
        const root = await axios.get('https://fleetflow-logistic-management-system.onrender.com/');
        log += `SUCCESS: ${root.data}\n`;

        // 2. Test Registration (Admin)
        log += "[2] Registering Admin User... ";
        const adminEmail = `admin_${Date.now()}@fleetflow.com`;
        const regRes = await axios.post(`${API_URL}/auth/register`, {
            fullName: 'System Admin',
            email: adminEmail,
            password: 'Password123!',
            role: 'admin'
        });
        const token = regRes.data.token;
        log += `SUCCESS: Admin Registered (Token: ${token.substring(0, 10)}...)\n`;

        // 3. Test Vehicle Creation (Admin)
        log += "[3] Creating Vehicle (as Admin)... ";
        const vehiclePlate = `TEST-${Math.floor(Math.random() * 9000) + 1000}`;
        const vehRes = await axios.post(`${API_URL}/vehicles`, {
            licensePlate: vehiclePlate,
            modelName: 'Tesla Semi Test',
            vehicleType: 'Truck',
            maxCapacity: 5000,
            odometer: 100,
            status: 'Available'
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        log += `SUCCESS: Vehicle ${vehiclePlate} Created\n`;

        // 4. Test RBAC: Non-Admin (Dispatcher) trying to create vehicle
        log += "[4] Testing RBAC (Dispatcher trying to Create)... ";
        const dispEmail = `disp_${Date.now()}@fleetflow.com`;
        const dispReg = await axios.post(`${API_URL}/auth/register`, {
            fullName: 'Dispatcher User',
            email: dispEmail,
            password: 'Password123!',
            role: 'dispatcher'
        });
        const dispToken = dispReg.data.token;

        try {
            await axios.post(`${API_URL}/vehicles`, {
                licensePlate: 'FAIL-123',
                modelName: 'Should Fail',
                vehicleType: 'Van',
                maxCapacity: 1000,
                odometer: 0,
                status: 'Available'
            }, {
                headers: { Authorization: `Bearer ${dispToken}` }
            });
            log += "FAILURE: Dispatcher was able to create a vehicle (X)\n";
        } catch (err) {
            log += `SUCCESS: Access Denied as expected (${err.response?.status}: ${err.response?.data?.message})\n`;
        }

        log += "\n--- Verification Complete ---\n";
    } catch (err) {
        log += `\nFATAL ERROR DURING TEST: ${err.message}\n`;
        if (err.response) log += `Response Body: ${JSON.stringify(err.response.data)}\n`;
    }

    fs.writeFileSync(LOG_FILE, log);
    console.log("Verification log saved to", LOG_FILE);
}

runTests();
