// middleware/authAdmin.js
const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
  const token =
    req.cookies?.authToken ||
    (req.headers.authorization && req.headers.authorization.split(' ')[1]);

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'changeme_secret', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
}

// ensure the user is a customer
function authenticateCustomer(req, res, next) {
  if (req.user?.type !== 'customer') {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
}

// generic pass-through (for routes valid for any authenticated user)
function authenticate(req, res, next) {
  return authenticateToken(req, res, next);
}

module.exports = { authenticateToken, authenticateCustomer, authenticate };
