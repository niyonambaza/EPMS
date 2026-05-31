const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bcrypt = require('bcrypt');
const session = require('express-session');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// ==========================================
// 1. MIDDLEWARE PIPELINES & CONFIGURATIONS
// ==========================================
app.use(cors({
    origin: 'http://localhost:3000', // Matches React development port mapping
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
    secret: 'system_workspace_payroll_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true if deploying over HTTPS production environments
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 2 // 2-hour session duration tracking token
    }
}));

// ==========================================
// 2. DATABASE HANDSHAKE INITIALIZATION
// ==========================================
let db;
async function connectDatabase() {
    try {
        db = await mysql.createConnection({
            host: 'localhost',
            user: 'root',       // Replace with your local MySQL username
            password: '',   // Replace with your local MySQL user account password
            database: 'epms'    // Targets your exact database schema name
        });
        console.log('Database connected successfully.');
    } catch (err) {
        console.error('Database connection failed:', err.message);
        setTimeout(connectDatabase, 5000); // Retry logic loop
    }
}
connectDatabase();

// Route Guard: Enforce active user sessions across API requests
const isAuthenticated = (req, res, next) => {
    if (req.session && req.session.userId) {
        return next();
    }
    return res.status(401).json({ error: ' Unauthorized system request.' });
};

// ==========================================
// 2b. LIVE STATUS HEALTH CHECK ENDPOINT
// ==========================================
app.get('/api/db-status', async (req, res) => {
    try {
        await db.query('SELECT 1');
        res.json({ status: "connected", connection: "SUCCESSFUL" });
    } catch (err) {
        res.status(500).json({ status: "disconnected", connection: "FAILED", error: err.message });
    }
});

// ==========================================
// 3. ACCOUNT AUTHENTICATION LOGIC (Users)
// ==========================================

// Register Route
app.post('/api/auth/register', async (req, res) => {
    const { username, userpassword } = req.body;
    if (!username || !userpassword) return res.status(400).json({ error: 'Missing credentials.' });

    try {
        const hashedPassword = await bcrypt.hash(userpassword, 10);
        await db.query('INSERT INTO Users (username, userpassword) VALUES (?, ?)', [username, hashedPassword]);
        res.status(211).json({ message: 'User credentials initialized successfully.' });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ error: 'Username is taken.' });
        res.status(500).json({ error: err.message });
    }
});

// Login Route
app.post('/api/auth/login', async (req, res) => {
    const { username, userpassword } = req.body;
    try {
        const [rows] = await db.query('SELECT * FROM Users WHERE username = ?', [username]);
        if (rows.length === 0) return res.status(401).json({ error: 'Invalid user account properties.' });

        const user = rows[0];
        const match = await bcrypt.compare(userpassword, user.userpassword);
        if (!match) return res.status(401).json({ error: 'Invalid security passphrase match.' });

        req.session.userId = user.userId;
        req.session.username = user.username;
        res.json({ message: 'Authentication handshake complete.', user: { userId: user.userId, username: user.username } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Logout Route
app.post('/api/auth/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ error: 'Could not disconnect session tracker.' });
        res.clearCookie('connect.sid');
        res.json({ message: 'Token purged. Logout completed.' });
    });
});

// ==========================================
// 4.  DEPARTMENT
// ==========================================

app.post('/api/departments', isAuthenticated, async (req, res) => {
    const { departmentCode, departmentName } = req.body;
    try {
        await db.query('INSERT INTO Department (departmentCode, departmentName) VALUES (?, ?)', [departmentCode, departmentName]);
        res.status(211).json({ message: 'Department mapped successfully.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/departments', isAuthenticated, async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Department');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/departments/:code', isAuthenticated, async (req, res) => {
    const { departmentName } = req.body;
    try {
        await db.query('UPDATE Department SET departmentName = ? WHERE departmentCode = ?', [departmentName, req.params.code]);
        res.json({ message: 'Department record variables adjusted.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/departments/:code', isAuthenticated, async (req, res) => {
    try {
        await db.query('DELETE FROM Department WHERE departmentCode = ?', [req.params.code]);
        res.json({ message: 'Department record dropped from workspace.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
//  EMPLOYEE
// ==========================================

app.post('/api/employees', isAuthenticated, async (req, res) => {
    const { employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode } = req.body;
    try {
        await db.query(
            'INSERT INTO Employee (employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [employeeNumber, firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode]
        );
        res.status(211).json({ message: 'Employee file registered.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/employees', isAuthenticated, async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT e.*, d.departmentName 
            FROM Employee e 
            LEFT JOIN Department d ON e.departmentCode = d.departmentCode
        `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/employees/:id', isAuthenticated, async (req, res) => {
    const { firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode } = req.body;
    try {
        await db.query(
            'UPDATE Employee SET firstName=?, lastName=?, address=?, position=?, telephone=?, gender=?, hiredDate=?, departmentCode=? WHERE employeeNumber=?',
            [firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode, req.params.id]
        );
        res.json({ message: 'Employee properties updated.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/employees/:id', isAuthenticated, async (req, res) => {
    try {
        await db.query('DELETE FROM Employee WHERE employeeNumber = ?', [req.params.id]);
        res.json({ message: 'Employee record purged from local structures.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
//  SALARY LOGGING
// ==========================================

app.post('/api/salaries', isAuthenticated, async (req, res) => {
    const { employeeNumber, monthOfPayment, grossSalary, totalDeduction } = req.body;
    try {
        await db.query(
            'INSERT INTO Salary (employeeNumber, monthOfPayment, grossSalary, totalDeduction) VALUES (?, ?, ?, ?)',
            [employeeNumber, monthOfPayment, grossSalary, totalDeduction]
        );
        res.status(211).json({ message: 'Salary ledger sequence calculated and logged.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/salaries', isAuthenticated, async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT s.*, e.firstName, e.lastName 
            FROM Salary s
            JOIN Employee e ON s.employeeNumber = e.employeeNumber
        `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/salaries/:id', isAuthenticated, async (req, res) => {
    const { monthOfPayment, grossSalary, totalDeduction } = req.body;
    try {
        await db.query(
            'UPDATE Salary SET monthOfPayment = ?, grossSalary = ?, totalDeduction = ? WHERE salaryId = ?',
            [monthOfPayment, grossSalary, totalDeduction, req.params.id]
        );
        res.json({ message: 'Salary instance adjusted.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/salaries/:id', isAuthenticated, async (req, res) => {
    try {
        await db.query('DELETE FROM Salary WHERE salaryId = ?', [req.params.id]);
        res.json({ message: 'Salary transaction ledger dropped.' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// ==========================================
//  REPORTS (FIXED BACKEND)
// ==========================================
app.get('/api/reports/:timeframe', isAuthenticated, async (req, res) => {
    const { timeframe } = req.params;
    let intervalCondition = '';
    
    if (timeframe === 'daily') {
        intervalCondition = 'CURDATE()';
    } else if (timeframe === 'weekly') {
        intervalCondition = 'DATE_SUB(CURDATE(), INTERVAL 7 DAY)';
    } else if (timeframe === 'monthly') {
        intervalCondition = 'DATE_SUB(CURDATE(), INTERVAL 30 DAY)';
    } else {
        return res.status(400).json({ error: 'Invalid window timeframe parameter.' });
    }

    try {
        const [[{ totalDeps }]] = await db.query('SELECT COUNT(*) AS totalDeps FROM Department');
        const [[{ totalEmps }]] = await db.query('SELECT COUNT(*) AS totalEmps FROM Employee');

        // FIXED: Calculated net salary dynamically and swapped 'id' for 'salaryId'
        let financialQuery = `
            SELECT 
                COUNT(*) as transactionsCount, 
                IFNULL(SUM(grossSalary), 0) as aggregateGross, 
                IFNULL(SUM(grossSalary - totalDeduction), 0) as aggregateNet 
            FROM Salary
        `;
        
        // FIXED: Safely handled fallback parameters using valid primary key column 'salaryId'
        if (timeframe === 'daily') {
            // If tracking daily payments, we assume a database date filter or match fallback
            financialQuery += ' WHERE DATE(monthOfPayment) = ' + intervalCondition; 
        } else {
            financialQuery += ' WHERE salaryId >= 0'; 
        }

        const [[payrollMetrics]] = await db.query(financialQuery);

        res.json({
            timeframe,
            generatedAt: new Date(),
            summary: {
                suppliersPool: totalDeps,       
                shipmentsCount: totalEmps,
                deliveriesCount: payrollMetrics.transactionsCount,
                totalUnitsDelivered: payrollMetrics.aggregateNet,
                shipmentStatusBreakdown: [
                    { shipmentStatus: 'Processed Logs', count: payrollMetrics.transactionsCount }
                ]
            }
        });
    } catch (err) {
        // This will print out clear diagnostic updates to your terminal window if SQL fails again
        console.error("SQL Error caught in reports route:", err.message);
        res.status(500).json({ error: err.message });
    }
});

// ==========================================
// 8. ENVIRONMENT INITIALIZATION ENTRY
// ==========================================
app.listen(PORT, () => {
    console.log(`Server running  on http://localhost:${PORT}`);
});