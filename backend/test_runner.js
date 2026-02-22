import axios from 'axios';
import fs from 'fs';

const API_URL = 'https://fleetflow-logistic-management-system.onrender.com/api';

async function runTests() {
    const results = {
        timestamp: new Date().toISOString(),
        tests: []
    };

    const addTest = (name, status, details) => {
        results.tests.push({ name, status, details });
    };

    try {
        // 1. Auth: Register Admin
        try {
            const email = `admin_${Date.now()}@test.com`;
            const res = await axios.post(`${API_URL}/auth/register`, {
                fullName: 'Test Admin',
                email,
                password: 'Password123!',
                role: 'admin'
            });
            addTest('Admin Registration', 'PASS', { email, userId: res.data.user.id });
            const token = res.data.token;

            // 2. Vehicle: Create as Admin
            const plate = `T-${Math.floor(Math.random() * 9999)}`;
            const vRes = await axios.post(`${API_URL}/vehicles`, {
                licensePlate: plate,
                modelName: 'Verification Truck',
                vehicleType: 'Truck',
                maxCapacity: 5000,
                odometer: 100,
                status: 'Available'
            }, { headers: { Authorization: `Bearer ${token}` } });
            addTest('Vehicle Creation (Admin)', 'PASS', { plate, id: vRes.data._id });

        } catch (err) {
            addTest('Admin Flow', 'FAIL', err.response?.data || err.message);
        }

        // 3. RBAC: Dispatcher Create Test
        try {
            const email = `disp_${Date.now()}@test.com`;
            const res = await axios.post(`${API_URL}/auth/register`, {
                fullName: 'Test Dispatcher',
                email,
                password: 'Password123!',
                role: 'dispatcher'
            });
            const token = res.data.token;

            try {
                await axios.post(`${API_URL}/vehicles`, {
                    licensePlate: 'FAIL-123',
                    modelName: 'Should Fail',
                    vehicleType: 'Van',
                    maxCapacity: 1000,
                    odometer: 0,
                    status: 'Available'
                }, { headers: { Authorization: `Bearer ${token}` } });
                addTest('Dispatcher RBAC Gate', 'FAIL', 'Dispatcher allowed to create vehicle');
            } catch (err) {
                addTest('Dispatcher RBAC Gate', 'PASS', `Blocked as expected (${err.response?.status})`);
            }
        } catch (err) {
            addTest('Dispatcher Flow', 'FAIL', err.response?.data || err.message);
        }

    } catch (err) {
        results.error = err.message;
    }

    fs.writeFileSync('./test_results.json', JSON.stringify(results, null, 2));
}

runTests();
