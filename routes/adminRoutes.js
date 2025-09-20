// routes/adminRoutes.js
const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');
const adminAuth = require('../middleware/authAdmin'); // we will create this next

// ---------------- PUBLIC ROUTES ----------------

// GET /admin → show admin login page
router.get('/', adminController.showLogin);

// POST /admin/login → process admin login
router.post('/login', adminController.login);

// POST /admin/logout → clear cookie and logout
router.post('/logout', adminController.logout);

// ---------------- PROTECTED ROUTES ----------------

// Everything below this line requires admin authentication
router.use(adminAuth);

// GET /admin/dashboard → show admin dashboard
router.get('/dashboard', adminController.dashboard);

// GET /admin/customers → list all customers
router.get('/customers', adminController.listCustomers);

// GET /admin/customers/:id → show customer detail
router.get('/customers/:id', adminController.viewCustomer);

// GET /admin/customers/:id/certificates → show customer certificates
router.get('/customers/:id/certificates', adminController.viewCertificates);

// GET /admin/customers/create → form to create new customer
router.get('/customers/create', adminController.showCreateCustomer);

// POST /admin/customers → create new customer
router.post('/customers', adminController.createCustomer);

module.exports = router;
