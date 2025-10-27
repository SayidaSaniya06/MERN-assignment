const jwt = require("jsonwebtoken");

module.exports = function(req, res, next) {
    // Get token from header Ex: Bearer <token> - Getes the second element(token)
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

  try {
    // verifies the token by comparing the passed token and existing token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // verifies the before request and stores in user_id so that it can be accessed anywhere using user_id
    req.user = decoded;
    // once verification then controller is passed to next function
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};
