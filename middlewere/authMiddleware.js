const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];
    try {
      const decoded = jwt.verify(token, "your_jwt_secret");
      req.user = decoded;
      next();
    } catch (err) {
      return res.status(401).json({ message: "Invalid token." });
    }
  } else {
    return res.status(401).json({ message: "No token provided." });
  }
};

module.exports = auth;
