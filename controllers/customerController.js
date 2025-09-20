const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Customer Login
const customerLogin = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const result = await pool.query('SELECT * FROM customers WHERE username = $1 AND active = true', [username]);
        
        if (result.rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const customer = result.rows[0];
        const isValidPassword = await bcrypt.compare(password, customer.password);

        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: customer.id, username: customer.username, type: 'customer' },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({ 
            token, 
            user: { 
                id: customer.id, 
                username: customer.username, 
                customerName: customer.customer_name,
                type: 'customer' 
            } 
        });
    } catch (error) {
        console.error('Customer login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Customer Registration
const customerRegister = async (req, res) => {
    try {
        const { customerName, contactNumber, companyName, username, password } = req.body;

        // Check if username already exists
        const existingCustomer = await pool.query('SELECT id FROM customers WHERE username = $1', [username]);
        if (existingCustomer.rows.length > 0) {
            return res.status(400).json({ error: 'Username already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            'INSERT INTO customers (customer_name, contact_number, company_name, username, password) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [customerName, contactNumber, companyName, username, hashedPassword]
        );

        const newCustomer = result.rows[0];
        res.status(201).json({
            id: newCustomer.id,
            customerName: newCustomer.customer_name,
            username: newCustomer.username,
            companyName: newCustomer.company_name
        });
    } catch (error) {
        console.error('Customer registration error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Get customer dashboard data
const getCustomerDashboard = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM customers WHERE id = $1', [req.user.id]);
        const customer = result.rows[0];
        
        res.json({
            id: customer.id,
            customerName: customer.customer_name,
            contactNumber: customer.contact_number,
            companyName: customer.company_name,
            username: customer.username,
            subscriptionExpiry: customer.subscription_expiry,
            active: customer.active,
            createdAt: customer.created_at
        });
    } catch (error) {
        console.error('Customer dashboard error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Update customer profile
const updateCustomerProfile = async (req, res) => {
    try {
        const { customerName, contactNumber, companyName } = req.body;
        const customerId = req.user.id;

        const result = await pool.query(
            'UPDATE customers SET customer_name = $1, contact_number = $2, company_name = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING *',
            [customerName, contactNumber, companyName, customerId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Customer not found' });
        }

        const updatedCustomer = result.rows[0];
        res.json({
            id: updatedCustomer.id,
            customerName: updatedCustomer.customer_name,
            contactNumber: updatedCustomer.contact_number,
            companyName: updatedCustomer.company_name,
            username: updatedCustomer.username,
            subscriptionExpiry: updatedCustomer.subscription_expiry,
            active: updatedCustomer.active,
            createdAt: updatedCustomer.created_at
        });
    } catch (error) {
        console.error('Update customer profile error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const generateCertificate = async (req, res) => {
  try {
    const { productName } = req.body;

    // Placeholder logic (replace with actual generation logic later)
    res.json({
      message: `Certificate for product '${productName}' generated successfully`,
      customerId: req.user.id
    });
  } catch (error) {
    console.error('Generate certificate error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
    customerLogin,
    customerRegister,
    getCustomerDashboard,
    updateCustomerProfile,
    generateCertificate
};
