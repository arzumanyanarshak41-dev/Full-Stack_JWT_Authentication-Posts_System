const jwt = require("jsonwebtoken");

function checkAccessToken(req, res, next) {
  try {
    const access = req.headers.authorization?.replace("Bearer ", "");
    if (!access) {
      return res.status(401).json({ message: "invalid access" });
    }
    try {
      const accessToken = jwt.verify(access, process.env.SECRET_KEY);
      res.locals.userId = accessToken.id;
      next();
    } catch (error) {
      return res.status(400).json({ message: "invalid access" });
    }
  } catch (err) {
    return res.status(401).json({ message: "invalid access" });
  }
}

module.exports = checkAccessToken;
