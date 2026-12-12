import generateId from "../utils.js";

export default (app) => {
  const posts = [];

  app.get("/posts/new", (req, res) => res.view("src/views/posts/new"));

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);

    if (!post) {
      res.status(404).send("Post not found");
      return;
    }
    res.view("src/views/posts/show", { post });
  });

  app.get("/posts", (req, res) => {
    res.view("src/views/posts/index", { posts });
  });

  app.post("/posts", (req, res) => {
    const { title, body } = req.body;

    if (!title || title.length < 2) {
      req.flash("error", "Ошибка создания поста!");
      return res.redirect("/posts");
    }

    const post = { id: generateId(), title, body };
    posts.push(post);
    req.flash("success", "Пост был успешно создан!");
    return res.redirect("/posts");
  });
};