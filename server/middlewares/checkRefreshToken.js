const jwt = require("jsonwebtoken");

function checkRefreshToken(req, res, next) {
  try {
    const refresh = req.cookies.rt
    if (!refresh) {
      return res.status(401).json({ message: "invalid refresh" });
    }
    try {
      const refreshToken = jwt.verify(refresh, process.env.SECRET_KEY_RT);
      res.locals.userId = refreshToken.id
      next();
    } catch (error) {
      return res.status(400).json({ message: "invalid refresh" });
    }
  } catch (err) {
    return res.status(401).json({ message: "invalid refresh" });
  }
}
module.exports = checkRefreshToken
