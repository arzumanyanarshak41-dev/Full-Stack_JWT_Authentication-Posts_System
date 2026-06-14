var express = require("express");
const checkToken = require("../middlewares/checkAccessToken");
const { usersController } = require("../Controller/UsersController");
var router = express.Router();

router.post("/users", usersController.postUser);

module.exports = router;
