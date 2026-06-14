const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
class AuthService {
  constructor(model, token) {
    this.model = model;
    this.token = token;
  }
  async getTokens(body) {
    const { email, password } = body;
    const user = await this.model.findOne({ email: email });
    if (user) {
      const isAuth = await bcrypt.compare(password, user.password);
      if (isAuth) {
        const accessToken = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
          expiresIn: "15m",
        });
        const refreshToken = jwt.sign(
          { id: user._id },
          process.env.SECRET_KEY_RT,
          {
            expiresIn: "15d",
          },
        );
        const tokensInDB = await this.token.findOneAndUpdate(
          { userId: user._id },
          { refreshToken, userId: user._id },
          { upsert: true, new: true },
        );
        return { accessToken, refreshToken };
      }
    }
    return null;
  }
  async getUser(id) {
    const user = await this.model.findById(id, { _id: false });
    return user;
  }
  async getNewAccess(userId) {
    const newAccess = jwt.sign({ id: userId }, process.env.SECRET_KEY, {
      expiresIn: "15m",
    });
    return newAccess;
  }
  async clearRefresh(refreshToken) {
    const deleted = await this.token.deleteOne({ refreshToken });
    return deleted.deletedCount > 0;
  }
}
module.exports = AuthService;
