const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Admin Login
const adminLogin = async (req, res) => {
    try {
        const { username, password } = req.body;
        console.log('Login attempt:', { username, password }); // Log the login attempt

        
        const result = await pool.query('SELECT * FROM admins WHERE username = $1', [username]);
         console.log('Database query result:', result.rows); // Log the database query result

        
        if (result.rows.length === 0) {
            console.log('Invalid username'); 
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const admin = result.rows[0];
        console.log('Admin record from database:', admin); // Log the admin record

        const isValidPassword = await bcrypt.compare(password, admin.password);
         console.log('Password comparison result:', isValidPassword); // Log the password comparison result


        if (!isValidPassword) {
                        console.log('Invalid password'); // Log invalid password
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: admin.id, username: admin.username, type: 'admin' },
            JWT_SECRET,
            { expiresIn: '24h' }
        );
                console.log('Generated JWT token:', token); // Log the generated JWT token


        res.json({ 
            token, 
            user: { 
                id: admin.id, 
                username: admin.username, 
                type: 'admin' 
            } 
        });
    } catch (error) {
        console.error('Admin login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Get all customers
const getCustomers = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, customer_name, contact_number, company_name, username, subscription_expiry, active, created_at FROM customers ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Get customers error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Create customer
const createCustomer = async (req, res) => {
    try {
        const { customerName, contactNumber, companyName, username, password, subscriptionExpiry } = req.body;

        // Check if username already exists
        const existingCustomer = await pool.query('SELECT id FROM customers WHERE username = $1', [username]);
        if (existingCustomer.rows.length > 0) {
            return res.status(400).json({ error: 'Username already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            'INSERT INTO customers (customer_name, contact_number, company_name, username, password, subscription_expiry) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [customerName, contactNumber, companyName, username, hashedPassword, subscriptionExpiry]
        );

        const newCustomer = result.rows[0];
        res.status(201).json({
            id: newCustomer.id,
            customerName: newCustomer.customer_name,
            contactNumber: newCustomer.contact_number,
            companyName: newCustomer.company_name,
            username: newCustomer.username,
            subscriptionExpiry: newCustomer.subscription_expiry,
            active: newCustomer.active,
            createdAt: newCustomer.created_at
        });
    } catch (error) {
        console.error('Create customer error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Update customer status
const updateCustomerStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { active } = req.body;

        const result = await pool.query(
            'UPDATE customers SET active = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
            [active, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Customer not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Update customer error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Generate certificate for customer
const generateCertificate = async (req, res) => {
    try {
        const { customerId } = req.params;
        
        // Get customer details
        const customerResult = await pool.query('SELECT * FROM customers WHERE id = $1', [customerId]);
        
        if (customerResult.rows.length === 0) {
            return res.status(404).json({ error: 'Customer not found' });
        }

        const customer = customerResult.rows[0];
        
        // Generate certificate data (you can customize this)
        const certificateData = {
            customerName: customer.customer_name,
            companyName: customer.company_name,
            certificateId: `CERT-${Date.now()}-${customer.id}`,
            issuedDate: new Date().toISOString(),
            expiryDate: customer.subscription_expiry || new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'active'
        };

        // In a real application, you might want to store this in a certificates table
        // For now, we'll just return the certificate data
        res.json({
            message: 'Certificate generated successfully',
            certificate: certificateData
        });
    } catch (error) {
        console.error('Generate certificate error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    adminLogin,
    getCustomers,
    createCustomer,
    updateCustomerStatus,
    generateCertificate
};
