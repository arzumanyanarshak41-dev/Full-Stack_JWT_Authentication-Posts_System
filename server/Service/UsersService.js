class UsersService {
  constructor(model) {
    this.model = model;
  }
  async postUser(body) {
    const doc = await this.model(body);
    const newUser = await doc.save()
    return newUser
  }
}
module.exports = UsersService;
