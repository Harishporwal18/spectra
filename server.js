const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const adminRoutes = require('./routes/adminRoutes');
const customerRoutes = require('./routes/customerRoutes');

const { authenticateToken, authenticateCustomer } = require('./middleware/auth');
const authAdmin = require('./middleware/authAdmin');

const app = express();
const PORT = process.env.PORT || 3000;

// ------------------ Middleware ------------------
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public')); // static files for UI

// ------------------ API Routes ------------------
app.use('/api/admin', adminRoutes);
app.use('/api/customer', customerRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Spectra API',
  });
});

// ------------------ Customer Web Routes ------------------
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/customer-login.html'));
});

app.get('/dashboard', authenticateToken, authenticateCustomer, (req, res) => {
  res.sendFile(path.join(__dirname, 'public/customer-dashboard.html'));
});

app.get('/generate-certificate', authenticateToken, authenticateCustomer, (req, res) => {
  res.sendFile(path.join(__dirname, 'public/customer-generate-certificate.html'));
});

app.get('/history', authenticateToken, authenticateCustomer, (req, res) => {
  res.sendFile(path.join(__dirname, 'public/customer-history.html'));
});

// ------------------ Admin Web Routes ------------------
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/admin-login.html'));
});

app.get('/admin/dashboard', authAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, 'public/admin-dashboard.html'));
});

app.get('/admin/customers', authAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, 'public/admin-customers.html'));
});

app.get('/admin/customers/:id', authAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, 'public/admin-customer-profile.html'));
});

app.get('/admin/customers/:id/certificates', authAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, 'public/admin-customer-certificates.html'));
});

// ------------------ API-Friendly Versions ------------------
// These endpoints return JSON, useful for frontend SPA or external clients
app.get('/api/customer/dashboard', authenticateToken, authenticateCustomer, (req, res) => {
  res.json({ message: 'Customer dashboard data', user: req.user });
});

app.get('/api/customer/history', authenticateToken, authenticateCustomer, (req, res) => {
  res.json({ message: 'Customer history data (certificates, etc.)' });
});

app.get('/api/admin/dashboard', authAdmin, (req, res) => {
  res.json({ message: 'Admin dashboard data', admin: req.admin });
});

app.get('/api/admin/customers', authAdmin, (req, res) => {
  res.json({ message: 'List of customers (fetch from DB here)' });
});

// ------------------ Catch-All ------------------
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// ------------------ Error Middleware ------------------
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
  });
});

// ------------------ Start Server ------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api/`);
});
