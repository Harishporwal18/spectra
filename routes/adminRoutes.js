const express = require('express');
const router = express.Router();
const { authenticateToken, authenticateAdmin } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

// Admin Login Route
router.post('/login', adminController.adminLogin);
// Customer Registration Route
router.post('/customers', adminController.createCustomer);
// Protected Admin Routes
router.get('/customers', authenticateToken, authenticateAdmin, adminController.getCustomers);
router.put('/customers/:id', authenticateToken, authenticateAdmin, adminController.updateCustomerStatus);
router.post('/customers/:customerId/certificate', authenticateToken, authenticateAdmin, adminController.generateCertificate);
module.exports = router;

