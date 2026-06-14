var express = require("express");
const { authController } = require("../Controller/AuthController");
const checkAccessToken = require("../middlewares/checkAccessToken");
const checkRefreshToken = require("../middlewares/checkRefreshToken");
var router = express.Router();

/* GET home page. */
router.post("/login", authController.getTokens);
router.get("/getUser", checkAccessToken, authController.getUser);
router.get("/getAccess",checkRefreshToken,authController.getNewAccess)
router.get("/clearCookie",authController.clearCookie)

module.exports = router;
