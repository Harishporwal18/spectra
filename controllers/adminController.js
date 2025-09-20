// controllers/adminController.js
const path = require('path');
const jwt = require('jsonwebtoken');

// serve login page
exports.showLogin = (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin-login.html'));
};

// process login form
exports.login = (req, res) => {
  const { username, password } = req.body;

  // TODO: replace with DB check
  if (username === 'admin' && password === 'admin123') {
    const token = jwt.sign(
      { username, role: 'admin' },
      process.env.JWT_SECRET || 'changeme_secret',
      { expiresIn: '2h' }
    );

    // set cookie
    res.cookie('authToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return res.redirect('/admin/dashboard');
  }

  res.status(401).send('Invalid credentials');
};

// clear token
exports.logout = (req, res) => {
  res.clearCookie('authToken');
  res.redirect('/admin');
};

// protected pages
exports.dashboard = (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin-dashboard.html'));
};

exports.listCustomers = (req, res) => {
  res.send('Customer list goes here');
};

exports.viewCustomer = (req, res) => {
  res.send(`Customer details for ID ${req.params.id}`);
};

exports.viewCertificates = (req, res) => {
  res.send(`Certificates for customer ${req.params.id}`);
};

exports.showCreateCustomer = (req, res) => {
  res.send('Form for creating a new customer');
};

exports.createCustomer = (req, res) => {
  res.send('Customer created (placeholder)');
};
