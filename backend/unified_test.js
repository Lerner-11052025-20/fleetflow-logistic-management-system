import axios from 'axios';
import { spawn } from 'child_process';
import fs from 'fs';

const LOG_FILE = './unified_verification.log';
const logger = (msg) => {
    console.log(msg);
    fs.appendFileSync(LOG_FILE, `${new Date().toISOString()} - ${msg}\n`);
};

fs.writeFileSync(LOG_FILE, "--- Unified Verification Start ---\n");

async function run() {
    logger("Starting Backend Server...");
    const server = spawn('node', ['server.js'], {
        cwd: process.cwd(),
        env: { ...process.env, PORT: '5001', MONGO_URI: 'mongodb://localhost:27017/test' } // Use local mock if possible or existing URI
    });

    server.stdout.on('data', (data) => logger(`SERVER STDOUT: ${data}`));
    server.stderr.on('data', (data) => logger(`SERVER STDERR: ${data}`));

    // Wait for server to be ready
    logger("Waiting for server...");
    let ready = false;
    for (let i = 0; i < 15; i++) {
        try {
            await axios.get('http://localhost:5001/');
            ready = true;
            break;
        } catch (e) {
            await new Promise(r => setTimeout(r, 1000));
        }
    }

    if (!ready) {
        logger("Server failed to start in time.");
        server.kill();
        return;
    }

    logger("Server is READY. Running API Tests...");
    const API_URL = 'http://localhost:5001/api';

    try {
        const email = `test_${Date.now()}@verify.com`;
        logger(`Testing Registration (${email})...`);
        const regRes = await axios.post(`${API_URL}/auth/register`, {
            fullName: 'Manual Verify',
            email,
            password: 'Password123!',
            role: 'admin'
        });
        logger("Registration PASS");

        const token = regRes.data.token;
        logger("Testing Vehicle Creation...");
        const vehRes = await axios.post(`${API_URL}/vehicles`, {
            licensePlate: `V-${Math.floor(Math.random() * 1000)}`,
            modelName: 'Verified Model',
            vehicleType: 'Truck',
            maxCapacity: 2000,
            odometer: 0,
            status: 'Available'
        }, { headers: { Authorization: `Bearer ${token}` } });
        logger("Vehicle Creation PASS");

        logger("Testing RBAC (Dispatcher Access)...");
        const dEmail = `disp_${Date.now()}@verify.com`;
        const dReg = await axios.post(`${API_URL}/auth/register`, {
            fullName: 'Dispatcher Verify',
            email: dEmail,
            password: 'Password123!',
            role: 'dispatcher'
        });

        try {
            await axios.post(`${API_URL}/vehicles`, { licensePlate: 'FAIL', modelName: 'M', vehicleType: 'Van', maxCapacity: 1, odometer: 0 }, { headers: { Authorization: `Bearer ${dReg.data.token}` } });
            logger("RBAC FAIL: Dispatcher allowed to create");
        } catch (e) {
            logger(`RBAC PASS: Dispatcher blocked (${e.response?.status})`);
        }

    } catch (err) {
        logger(`TEST ERROR: ${err.message}`);
        if (err.response) logger(`RESPONSE: ${JSON.stringify(err.response.data)}`);
    }

    logger("Cleaning up...");
    server.kill();
    logger("--- Unified Verification End ---");
    process.exit(0);
}

run();
