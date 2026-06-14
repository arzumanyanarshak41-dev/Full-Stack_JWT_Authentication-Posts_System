class UsersController {
  async postUser(req, res) {
    try {
      const newUser = await req.app.locals.service.users.postUser(req.body);
      res.status(200).json(newUser);
    } catch (error) {
      res.status(400).json(error.message);
    }
  }
}
module.exports.usersController = new UsersController();
