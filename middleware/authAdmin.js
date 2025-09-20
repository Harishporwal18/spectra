// middleware/authAdmin.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    // Token from cookie or Authorization header
    const token =
      req.cookies?.authToken ||
      (req.headers.authorization && req.headers.authorization.split(' ')[1]);

    if (!token) {
      return res.redirect('/admin'); // not logged in, go to login page
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET || 'changeme_secret');

    // must be admin
    if (payload.role !== 'admin') {
      return res.status(403).send('Forbidden');
    }

    req.admin = payload; // attach admin info to request
    next();
  } catch (err) {
    console.error('Auth error:', err.message);
    res.redirect('/admin');
  }
};
