var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
var indexRouter = require("./routes/auth");
var usersRouter = require("./routes/users");
var postsRoute = require("./routes/posts");
const usersModel = require("./model/usersModel");
const postsModel = require("./model/postsModel");
const tokenModel = require("./model/tokenModel");
const UsersService = require("./Service/UsersService");
const PostsService = require("./Service/PostsService");
const AuthService = require("./Service/AuthService");

mongoose.connect(process.env.URL + "/usersDB");
var app = express();
app.locals.models = {
  users: usersModel,
  posts: postsModel,
  token: tokenModel,
};
app.locals.service = {
  users: new UsersService(app.locals.models.users),
  posts: new PostsService(app.locals.models.posts),
  auth: new AuthService(app.locals.models.users, app.locals.models.token),
};
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "uploads")));


app.use("/", indexRouter);
app.use("/", usersRouter);
app.use("/", postsRoute);
// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render("error");
});

module.exports = app;
