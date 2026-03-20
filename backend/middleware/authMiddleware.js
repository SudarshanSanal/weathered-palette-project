// Nessart simple comments: clean file header
const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  let token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token, access denied",
    });
  }

  if (token.startsWith("Bearer ")) {
    token = token.slice(7, token.length);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "SUPERSECRET123");
    req.user = decoded; // attach user data
    next();
  } catch (err) {
    console.log("JWT ERROR:", err);
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};
