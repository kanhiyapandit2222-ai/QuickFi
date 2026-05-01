/*
 * QuickFix - Backend Server (server.js)
 * Web Technology Lab - B.Tech Semester 2
 * Author: Aditya
 *
 * Built with Node.js + Express.
 * I originally planned to use Python Flask but went with
 * Node.js since sir recommended it. Same concept though -
 * routes, request, response.
 *
 * Libraries used:
 *   express      - web server framework
 *   lowdb        - JSON file as database
 *   bcryptjs     - password hashing for security
 *   jsonwebtoken - login session tokens
 *   cors         - allow cross-origin requests
 *
 * Database is just db.json - a simple JSON file where
 * all the data gets stored automatically by LowDB.
 */

// importing required packages
const express = require('express');
const cors    = require('cors');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const path    = require('path');
const low     = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');

const app  = express();
const PORT = process.env.PORT || 3000;   // Render.com uses PORT env variable
const SECRET = process.env.JWT_SECRET || 'qf_2025_secret_do_not_share';

// middleware - runs on every request
app.use(cors());
app.use(express.json());          // parse JSON request body
app.use(express.static(__dirname)); // serve HTML/CSS/JS files

// LowDB setup - using JSON file as a simple database
const adapter = new FileSync(path.join(__dirname, 'db.json'));
const db = low(adapter);

// if db.json is empty, set up the default structure
db.defaults({
    providers: [],   // service providers list
    users: [],       // registered users
    loginLogs: []    // login/signup activity log
}).write();

// seed providers if the list is empty
if (db.get('providers').value().length === 0) {
    var initialProviders = [
        // Jaipur
        { id: 1, name: 'Rajesh Kumar', service: 'Plumber', rating: 4.8, reviews: 127, phone: '+91 98765 43210', exp: '10 years', city: 'Jaipur', addedOn: new Date().toISOString() },
        { id: 2, name: 'Amit Sharma', service: 'Carpenter', rating: 4.9, reviews: 98, phone: '+91 98765 43211', exp: '8 years', city: 'Jaipur', addedOn: new Date().toISOString() },
        { id: 3, name: 'Suresh Patel', service: 'Electrician', rating: 4.7, reviews: 156, phone: '+91 98765 43212', exp: '12 years', city: 'Jaipur', addedOn: new Date().toISOString() },
        { id: 4, name: 'Vikram Singh', service: 'Painter', rating: 4.6, reviews: 89, phone: '+91 98765 43213', exp: '7 years', city: 'Jaipur', addedOn: new Date().toISOString() },
        { id: 5, name: 'Deepak Verma', service: 'AC Technician', rating: 4.9, reviews: 142, phone: '+91 98765 43214', exp: '9 years', city: 'Jaipur', addedOn: new Date().toISOString() },
        { id: 6, name: 'Manish Gupta', service: 'Cleaner', rating: 4.5, reviews: 73, phone: '+91 98765 43215', exp: '5 years', city: 'Jaipur', addedOn: new Date().toISOString() },
        { id: 7, name: 'Ramesh Yadav', service: 'Gardener', rating: 4.7, reviews: 64, phone: '+91 98765 43216', exp: '6 years', city: 'Jaipur', addedOn: new Date().toISOString() },
        { id: 8, name: 'Anil Mehta', service: 'Mechanic', rating: 4.8, reviews: 118, phone: '+91 98765 43217', exp: '11 years', city: 'Jaipur', addedOn: new Date().toISOString() },
        // Delhi
        { id: 9, name: 'Rohit Kapoor', service: 'Plumber', rating: 4.7, reviews: 210, phone: '+91 98100 11001', exp: '9 years', city: 'Delhi', addedOn: new Date().toISOString() },
        { id: 10, name: 'Sandeep Arora', service: 'Electrician', rating: 4.8, reviews: 185, phone: '+91 98100 11002', exp: '14 years', city: 'Delhi', addedOn: new Date().toISOString() },
        { id: 11, name: 'Pankaj Tiwari', service: 'Carpenter', rating: 4.6, reviews: 140, phone: '+91 98100 11003', exp: '10 years', city: 'Delhi', addedOn: new Date().toISOString() },
        { id: 12, name: 'Harish Joshi', service: 'AC Technician', rating: 4.9, reviews: 220, phone: '+91 98100 11004', exp: '12 years', city: 'Delhi', addedOn: new Date().toISOString() },
        { id: 13, name: 'Naresh Singh', service: 'Painter', rating: 4.5, reviews: 95, phone: '+91 98100 11005', exp: '6 years', city: 'Delhi', addedOn: new Date().toISOString() },
        { id: 14, name: 'Manoj Kumar', service: 'Cleaner', rating: 4.6, reviews: 80, phone: '+91 98100 11006', exp: '8 years', city: 'Delhi', addedOn: new Date().toISOString() },
        { id: 15, name: 'Ravi Shankar', service: 'Mechanic', rating: 4.7, reviews: 130, phone: '+91 98100 11007', exp: '11 years', city: 'Delhi', addedOn: new Date().toISOString() },
        { id: 16, name: 'Dinesh Goyal', service: 'Gardener', rating: 4.4, reviews: 55, phone: '+91 98100 11008', exp: '5 years', city: 'Delhi', addedOn: new Date().toISOString() },
        // Mumbai
        { id: 17, name: 'Rahul Patil', service: 'Plumber', rating: 4.8, reviews: 300, phone: '+91 98200 22001', exp: '13 years', city: 'Mumbai', addedOn: new Date().toISOString() },
        { id: 18, name: 'Sanjay Desai', service: 'Electrician', rating: 4.7, reviews: 260, phone: '+91 98200 22002', exp: '10 years', city: 'Mumbai', addedOn: new Date().toISOString() },
        { id: 19, name: 'Ganesh Mane', service: 'Carpenter', rating: 4.9, reviews: 175, phone: '+91 98200 22003', exp: '15 years', city: 'Mumbai', addedOn: new Date().toISOString() },
        { id: 20, name: 'Vijay More', service: 'Painter', rating: 4.6, reviews: 120, phone: '+91 98200 22004', exp: '8 years', city: 'Mumbai', addedOn: new Date().toISOString() },
        { id: 21, name: 'Pritam Shah', service: 'AC Technician', rating: 4.8, reviews: 195, phone: '+91 98200 22005', exp: '11 years', city: 'Mumbai', addedOn: new Date().toISOString() },
        { id: 22, name: 'Kiran Sawant', service: 'Cleaner', rating: 4.5, reviews: 90, phone: '+91 98200 22006', exp: '7 years', city: 'Mumbai', addedOn: new Date().toISOString() },
        { id: 23, name: 'Sunil Thakur', service: 'Mechanic', rating: 4.7, reviews: 145, phone: '+91 98200 22007', exp: '9 years', city: 'Mumbai', addedOn: new Date().toISOString() },
        { id: 24, name: 'Prashant Jadhav', service: 'Gardener', rating: 4.4, reviews: 60, phone: '+91 98200 22008', exp: '4 years', city: 'Mumbai', addedOn: new Date().toISOString() },
        // Bangalore
        { id: 25, name: 'Karthik Reddy', service: 'Electrician', rating: 4.9, reviews: 280, phone: '+91 98400 33001', exp: '12 years', city: 'Bangalore', addedOn: new Date().toISOString() },
        { id: 26, name: 'Manju Gowda', service: 'Plumber', rating: 4.7, reviews: 165, phone: '+91 98400 33002', exp: '8 years', city: 'Bangalore', addedOn: new Date().toISOString() },
        { id: 27, name: 'Ravi Kumar', service: 'Carpenter', rating: 4.8, reviews: 200, phone: '+91 98400 33003', exp: '10 years', city: 'Bangalore', addedOn: new Date().toISOString() },
        { id: 28, name: 'Suresh Swamy', service: 'AC Technician', rating: 4.9, reviews: 310, phone: '+91 98400 33004', exp: '14 years', city: 'Bangalore', addedOn: new Date().toISOString() },
        { id: 29, name: 'Vikram Nair', service: 'Painter', rating: 4.6, reviews: 100, phone: '+91 98400 33005', exp: '6 years', city: 'Bangalore', addedOn: new Date().toISOString() },
        { id: 30, name: 'Anand Shetty', service: 'Mechanic', rating: 4.8, reviews: 190, phone: '+91 98400 33006', exp: '11 years', city: 'Bangalore', addedOn: new Date().toISOString() },
        { id: 31, name: 'Ramesh Babu', service: 'Cleaner', rating: 4.5, reviews: 70, phone: '+91 98400 33007', exp: '5 years', city: 'Bangalore', addedOn: new Date().toISOString() },
        { id: 32, name: 'Gopal Krishna', service: 'Gardener', rating: 4.6, reviews: 85, phone: '+91 98400 33008', exp: '7 years', city: 'Bangalore', addedOn: new Date().toISOString() },
        // Hyderabad
        { id: 33, name: 'Srinivas Rao', service: 'Electrician', rating: 4.8, reviews: 190, phone: '+91 98500 44001', exp: '11 years', city: 'Hyderabad', addedOn: new Date().toISOString() },
        { id: 34, name: 'Rajendra Prasad', service: 'Plumber', rating: 4.7, reviews: 145, phone: '+91 98500 44002', exp: '9 years', city: 'Hyderabad', addedOn: new Date().toISOString() },
        { id: 35, name: 'Venkat Reddy', service: 'AC Technician', rating: 4.9, reviews: 240, phone: '+91 98500 44003', exp: '13 years', city: 'Hyderabad', addedOn: new Date().toISOString() },
        { id: 36, name: 'Krishna Murthy', service: 'Painter', rating: 4.5, reviews: 88, phone: '+91 98500 44004', exp: '6 years', city: 'Hyderabad', addedOn: new Date().toISOString() },
        { id: 37, name: 'Balaji Sharma', service: 'Carpenter', rating: 4.7, reviews: 120, phone: '+91 98500 44005', exp: '8 years', city: 'Hyderabad', addedOn: new Date().toISOString() },
        { id: 38, name: 'Mahesh Kumar', service: 'Mechanic', rating: 4.6, reviews: 160, phone: '+91 98500 44006', exp: '10 years', city: 'Hyderabad', addedOn: new Date().toISOString() },
        // Chennai
        { id: 39, name: 'Murugan Pillai', service: 'Plumber', rating: 4.7, reviews: 200, phone: '+91 98600 55001', exp: '12 years', city: 'Chennai', addedOn: new Date().toISOString() },
        { id: 40, name: 'Selvam Nathan', service: 'Electrician', rating: 4.8, reviews: 230, phone: '+91 98600 55002', exp: '10 years', city: 'Chennai', addedOn: new Date().toISOString() },
        { id: 41, name: 'Arun Kumar', service: 'Carpenter', rating: 4.9, reviews: 155, phone: '+91 98600 55003', exp: '14 years', city: 'Chennai', addedOn: new Date().toISOString() },
        { id: 42, name: 'Suresh Babu', service: 'AC Technician', rating: 4.8, reviews: 195, phone: '+91 98600 55004', exp: '9 years', city: 'Chennai', addedOn: new Date().toISOString() },
        { id: 43, name: 'Kannan Raj', service: 'Painter', rating: 4.6, reviews: 105, phone: '+91 98600 55005', exp: '7 years', city: 'Chennai', addedOn: new Date().toISOString() },
        { id: 44, name: 'Velu Swami', service: 'Mechanic', rating: 4.7, reviews: 175, phone: '+91 98600 55006', exp: '11 years', city: 'Chennai', addedOn: new Date().toISOString() },
        // Kolkata
        { id: 45, name: 'Subhash Ghosh', service: 'Plumber', rating: 4.6, reviews: 135, phone: '+91 98700 66001', exp: '9 years', city: 'Kolkata', addedOn: new Date().toISOString() },
        { id: 46, name: 'Amit Banerjee', service: 'Electrician', rating: 4.8, reviews: 175, phone: '+91 98700 66002', exp: '11 years', city: 'Kolkata', addedOn: new Date().toISOString() },
        { id: 47, name: 'Ratan Das', service: 'Carpenter', rating: 4.7, reviews: 115, phone: '+91 98700 66003', exp: '8 years', city: 'Kolkata', addedOn: new Date().toISOString() },
        { id: 48, name: 'Pradip Roy', service: 'AC Technician', rating: 4.9, reviews: 210, phone: '+91 98700 66004', exp: '13 years', city: 'Kolkata', addedOn: new Date().toISOString() },
        { id: 49, name: 'Sujit Mondal', service: 'Painter', rating: 4.5, reviews: 80, phone: '+91 98700 66005', exp: '6 years', city: 'Kolkata', addedOn: new Date().toISOString() },
        { id: 50, name: 'Biswajit Pal', service: 'Mechanic', rating: 4.7, reviews: 140, phone: '+91 98700 66006', exp: '10 years', city: 'Kolkata', addedOn: new Date().toISOString() },
        // Pune
        { id: 51, name: 'Sachin Kulkarni', service: 'Plumber', rating: 4.8, reviews: 160, phone: '+91 98800 77001', exp: '10 years', city: 'Pune', addedOn: new Date().toISOString() },
        { id: 52, name: 'Nitin Joshi', service: 'Electrician', rating: 4.7, reviews: 195, phone: '+91 98800 77002', exp: '12 years', city: 'Pune', addedOn: new Date().toISOString() },
        { id: 53, name: 'Pramod Bhosale', service: 'Carpenter', rating: 4.9, reviews: 130, phone: '+91 98800 77003', exp: '9 years', city: 'Pune', addedOn: new Date().toISOString() },
        { id: 54, name: 'Sandesh Deshpande', service: 'AC Technician', rating: 4.8, reviews: 220, phone: '+91 98800 77004', exp: '11 years', city: 'Pune', addedOn: new Date().toISOString() },
        { id: 55, name: 'Ajay Pawar', service: 'Painter', rating: 4.6, reviews: 95, phone: '+91 98800 77005', exp: '7 years', city: 'Pune', addedOn: new Date().toISOString() },
        { id: 56, name: 'Vishal Kamble', service: 'Mechanic', rating: 4.7, reviews: 155, phone: '+91 98800 77006', exp: '10 years', city: 'Pune', addedOn: new Date().toISOString() },
    ];

    db.get('providers').push(...initialProviders).write();
    console.log('  Seeded', initialProviders.length, 'providers into database.');
}

// -----------------------------------------------
// PROVIDERS API - routes to search/filter providers
// -----------------------------------------------

// GET /api/providers
// supports query params: city, service, q (search text)
app.get('/api/providers', function (req, res) {
    var city    = req.query.city;
    var service = req.query.service;
    var q       = req.query.q;    // search query

    // get all providers first, then filter
    var list = db.get('providers').value();

    // filter by city if provided
    if (city)    list = list.filter(function (p) { return p.city === city; });

    // filter by service type (Plumber, Electrician etc.)
    if (service) list = list.filter(function (p) { return p.service === service; });

    // search in name or service field
    if (q) {
        var query = q.toLowerCase();
        list = list.filter(function (p) {
            return p.name.toLowerCase().includes(query)
                || p.service.toLowerCase().includes(query);
        });
    }

    // sort by highest rating first
    list = list.sort(function (a, b) { return b.rating - a.rating; });

    res.json({ success: true, count: list.length, providers: list });
});

// GET /api/providers/:id - get single provider by ID
app.get('/api/providers/:id', function (req, res) {
    var id = parseInt(req.params.id);
    var provider = db.get('providers').find({ id: id }).value();
    if (!provider) return res.status(404).json({ success: false, message: 'Provider not found' });
    res.json({ success: true, provider: provider });
});

// -----------------------------------------------
// AUTH API - Login and Registration
// -----------------------------------------------

/*
 * POST /api/auth/register - register a new user
 * Steps:
 *   1. Validate input fields (name, email, password)
 *   2. Check if email already exists (prevent duplicates)
 *   3. Hash the password with bcrypt (never store plain text)
 *   4. Save new user to db.json
 *   5. Generate JWT token and send it back
 */
app.post('/api/auth/register', async function (req, res) {
    try {
        // get form data and trim whitespace
        var name     = (req.body.name || '').trim();
        var email    = (req.body.email || '').trim().toLowerCase();
        var phone    = (req.body.phone || 'N/A').trim();
        var password = req.body.password || '';

        // basic validation
        if (!name || !email || !password)
            return res.status(400).json({ success: false, message: 'Name, Email and Password are required' });

        // password length check
        if (password.length < 6)
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });

        // check for duplicate email
        var existing = db.get('users').find({ email: email }).value();
        if (existing)
            return res.status(409).json({ success: false, message: 'This email is already registered' });

        // hash the password - 10 salt rounds (standard)
        var hashedPw = await bcrypt.hash(password, 10);
        var newId    = Date.now();   // using timestamp as unique ID
        var joinedAt = new Date().toLocaleString('en-IN');

        // create user object and save to database
        var newUser = {
            id: newId,
            name: name,
            email: email,
            phone: phone,
            password: hashedPw,   // storing hashed password, not plain text
            joinedAt: joinedAt
        };
        db.get('users').push(newUser).write();

        // log the registration activity
        db.get('loginLogs').push({
            id: Date.now(),
            user_name: name,
            email: email,
            phone: phone,
            action: 'Registered',
            log_time: joinedAt,
            timestamp: Math.floor(Date.now() / 1000)
        }).write();

        // generate JWT token valid for 7 days
        var token = jwt.sign({ id: newId, name: name, email: email }, SECRET, { expiresIn: '7d' });

        res.status(201).json({
            success: true,
            message: 'Account created! Welcome ' + name,
            token: token,
            user: { id: newId, name: name, email: email, phone: phone }
        });

    } catch (err) {
        console.error('Register error:', err.message);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

/*
 * POST /api/auth/login - user login
 * Steps:
 *   1. Find user by email or phone in the database
 *   2. Compare password with stored hash using bcrypt
 *   3. If correct, generate and return JWT token
 *   4. If wrong, return error message
 */
app.post('/api/auth/login', async function (req, res) {
    try {
        var emailOrPhone = (req.body.emailOrPhone || '').trim();
        var password = req.body.password || '';

        if (!emailOrPhone || !password)
            return res.status(400).json({ success: false, message: 'Email/Phone and Password are required' });

        // find user by email or phone number
        var users = db.get('users').value();
        var user = users.find(function (u) {
            return u.email === emailOrPhone.toLowerCase() || u.phone === emailOrPhone;
        });

        if (!user)
            return res.status(401).json({ success: false, message: 'Invalid credentials. Please try again.' });

        var match = await bcrypt.compare(password, user.password);
        if (!match)
            return res.status(401).json({ success: false, message: 'Invalid credentials. Please try again.' });

        // log the login activity
        db.get('loginLogs').push({
            id: Date.now(), user_name: user.name, email: user.email, phone: user.phone,
            action: 'Login', log_time: new Date().toLocaleString('en-IN'),
            timestamp: Math.floor(Date.now() / 1000)
        }).write();

        var token = jwt.sign({ id: user.id, name: user.name, email: user.email }, SECRET, { expiresIn: '7d' });

        res.json({
            success: true,
            message: 'Login successful! Welcome back, ' + user.name,
            token: token,
            user: { id: user.id, name: user.name, email: user.email, phone: user.phone }
        });
    } catch (err) {
        console.error('Login error:', err.message);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// -----------------------------------------------
// ADMIN API
// -----------------------------------------------

// GET /api/admin/stats - dashboard statistics
app.get('/api/admin/stats', function (req, res) {
    var logs = db.get('loginLogs').value();
    var users = db.get('users').value();
    var last = logs.length > 0 ? logs[logs.length - 1].user_name.split(' ')[0] : '—';

    var todayStr = new Date().toDateString();
    var todayCount = logs.filter(function (l) {
        return new Date(l.timestamp * 1000).toDateString() === todayStr;
    }).length;

    res.json({
        success: true,
        stats: {
            providers: db.get('providers').value().length,
            users: users.length,
            logins: logs.length,
            todayLogins: todayCount,
            lastLogin: last
        }
    });
});

// GET /api/admin/providers - list all providers
app.get('/api/admin/providers', function (req, res) {
    var list = db.get('providers').value();
    res.json({ success: true, count: list.length, providers: list });
});

// POST /api/admin/providers - add a new provider
app.post('/api/admin/providers', function (req, res) {
    var body = req.body;
    if (!body.name || !body.service || !body.city)
        return res.status(400).json({ success: false, message: 'Name, Service and City are required' });

    var newProvider = {
        id: Date.now(),
        name: body.name,
        service: body.service,
        rating: parseFloat(body.rating) || 4.5,
        reviews: parseInt(body.reviews) || 0,
        phone: body.phone || 'N/A',
        exp: body.exp || '1 year',
        city: body.city,
        addedOn: new Date().toISOString()
    };

    db.get('providers').push(newProvider).write();
    res.status(201).json({ success: true, message: body.name + ' added successfully!', provider: newProvider });
});

// DELETE /api/admin/providers/:id - remove a provider
app.delete('/api/admin/providers/:id', function (req, res) {
    var id = parseInt(req.params.id);
    var provider = db.get('providers').find({ id: id }).value();
    if (!provider) return res.status(404).json({ success: false, message: 'Provider not found' });
    db.get('providers').remove({ id: id }).write();
    res.json({ success: true, message: provider.name + ' removed successfully', provider: provider });
});

// GET /api/admin/users - list all users (without passwords)
app.get('/api/admin/users', function (req, res) {
    var users = db.get('users').value().map(function (u) {
        return { id: u.id, name: u.name, email: u.email, phone: u.phone, joined_at: u.joinedAt };
    });
    res.json({ success: true, count: users.length, users: users });
});

// DELETE /api/admin/users - clear all users
app.delete('/api/admin/users', function (req, res) {
    db.set('users', []).write();
    res.json({ success: true, message: 'All users have been deleted' });
});

// GET /api/admin/logs - get activity logs (newest first)
app.get('/api/admin/logs', function (req, res) {
    var logs = db.get('loginLogs').value().slice().reverse();
    res.json({ success: true, count: logs.length, logs: logs });
});

// DELETE /api/admin/logs - clear all logs
app.delete('/api/admin/logs', function (req, res) {
    db.set('loginLogs', []).write();
    res.json({ success: true, message: 'All logs have been cleared' });
});

// 404 handler for unknown routes
app.use(function (req, res) {
    res.status(404).json({ success: false, message: 'Route not found: ' + req.path });
});

// start the server
app.listen(PORT, function () {
    console.log('');
    console.log('  QuickFix Server running on http://localhost:' + PORT);
    console.log('  Database: db.json');
    console.log('');
    console.log('  Open in browser:');
    console.log('    http://localhost:' + PORT + '/a.html      <- Homepage');
    console.log('    http://localhost:' + PORT + '/login.html  <- Login/Signup');
    console.log('    http://localhost:' + PORT + '/admin.html  <- Admin Panel');
    console.log('');
});
