var express = require("express");
const checkToken = require("../middlewares/checkAccessToken");
const { postController } = require("../Controller/PostController");
const checkAccessToken = require("../middlewares/checkAccessToken");
const upload = require("../middlewares/fileOpening");
var router = express.Router();

router.get("/posts", postController.getPosts);
router.post(
  "/posts",
  checkAccessToken,
  upload.single("image"),
  postController.posting,
);
router.get("/posts/:id", postController.getOnePost);
router.patch("/posts/:id", postController.patchPost);
module.exports = router;
