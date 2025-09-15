const express = require('express');
const router = express.Router();
const { authenticateToken, authenticateCustomer, authenticate } = require('../middleware/auth');
const customerController = require('../controllers/customerController');

router.post('/login', customerController.customerLogin);

router.get('/dashboard', authenticateToken, authenticateCustomer, customerController.getCustomerDashboard);
router.put('/profile', authenticateToken, authenticateCustomer, customerController.updateCustomerProfile);
router.post('/generate-certificate', authenticate, customerController.generateCertificate);
module.exports = router;

