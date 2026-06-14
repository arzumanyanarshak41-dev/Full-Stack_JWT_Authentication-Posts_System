class AuthController {
  async getTokens(req, res) {
    try {
      const tokens = await req.app.locals.service.auth.getTokens(req.body);
      res.cookie("rt", tokens.refreshToken, {
        httpOnly: true,
        maxAge: 15 * 24 * 60 * 1000,
      });
      res.status(200).json({ accessToken: tokens.accessToken });
    } catch (error) {
      res.status(400).json(error.message);
    }
  }
  async getUser(req, res) {
    try {
      const user = await req.app.locals.service.auth.getUser(
        res.locals.userId,
        req.cookies.rt,
      );
      res.status(200).json(user);
    } catch (error) {
      res.status(400).json(error.message);
    }
  }
  async getNewAccess(req, res) {
    try {
      const newAccess = await req.app.locals.service.auth.getNewAccess(
        res.locals.userId,
      );
      res.status(200).json({ accessToken: newAccess });
    } catch (error) {
      res.status(400).json(error.message);
    }
  }
  async clearCookie(req, res) {
    const deleted = await req.app.locals.service.auth.clearRefresh(
      req.cookies.rt,
    );
    if (deleted) {
      res.clearCookie("rt");
      res.status(200).json({ message: "successful" });
    } else {
      res.status(400).json({ message: "invalid input" });
    }
  }
}
module.exports.authController = new AuthController();
