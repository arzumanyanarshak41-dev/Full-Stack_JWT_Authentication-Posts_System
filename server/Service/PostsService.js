const sharp = require("sharp");
class PostsService {
  constructor(model) {
    this.model = model;
  }
  async getPosts() {
    const posts = await this.model.find().populate("userId", "name email");
    return posts;
  }
  async posting(body, id, file) {
    const filename = Date.now() + ".webp";
    await sharp(file).webp().toFile(`uploads/${filename}`);
    const doc = await this.model({
      ...body,
      userId: id,
      image: `${process.env.BASE_URL}/${filename}`,
    });
    const post = await doc.save();
    return post;
  }
  async getOnePost(id) {
    const post = await this.model.findById(id).populate("userId");    
    return post;
  }
  async patchPost(id, body) {
    const newData = await this.model.findByIdAndUpdate(id, body, { new: true });
    return newData;
  }
}

module.exports = PostsService;
