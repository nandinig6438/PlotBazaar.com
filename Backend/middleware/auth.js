const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET; // Same as above

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Bearer <token>
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });

    req.user = user; // this contains user.id and user.email
    next();
  });
};

module.exports = authenticateToken;
