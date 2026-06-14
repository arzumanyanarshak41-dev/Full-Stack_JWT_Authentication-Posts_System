class PostController {
  async getPosts(req, res) {
    try {
      const posts = await req.app.locals.service.posts.getPosts();
      res.status(200).json(posts);
    } catch (error) {
      res.status(400).json(error.message);
    }
  }
  async posting(req, res) {
    try {
      const posts = await req.app.locals.service.posts.posting(
        req.body,
        res.locals.userId,
        req.file.buffer,
      );
      res.status(200).json(posts);
    } catch (error) {
      res.status(400).json(error.message);
    }
  }
  async getOnePost(req, res) {
    try {
      const post = await req.app.locals.service.posts.getOnePost(req.params.id);
      res.status(200).json(post);
    } catch (error) {
      res.status(400).json(error.message);
    }
  }
  async patchPost(req, res) {
    try {
      const newData = await req.app.locals.service.posts.patchPost(
        req.params.id,
        req.body,
      );
      res.status(200).json(newData)
    } catch (error) {
      res.status(400).json(error.message);
    }
  }
}
module.exports.postController = new PostController();
