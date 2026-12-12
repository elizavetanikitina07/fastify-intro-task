import _ from "lodash";

export default (app) => {
  const posts = [];

  const generateId = () => (posts.length + 1).toString();

  app.get("/posts/new", (req, res) => {
    res.view("src/views/posts/new");
  });

  app.get("/posts/:id/edit", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }
    return res.view("src/views/posts/edit", { post, errors: [] });
  });

  app.post("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }

    const title = req.body.title || "";
    const body = req.body.body || "";
    const errors = [];

    if (title.length < 2) {
      errors.push("Название не должно быть короче двух символов");
    }
    if (posts.some((p) => p.id !== post.id && p.title === title)) {
      errors.push("Статья с таким названием уже существует");
    }

    if (errors.length > 0) {
      return res.view("src/views/posts/edit", {
        post: { ...post, title, body },
        errors,
      });
    }

    post.title = title;
    post.body = body;

    res.redirect("/posts");
  });

  app.get("/posts", (req, res) => {
    let page = parseInt(req.query.page || 1, 10);
    const per = 5;
    const chunked = _.chunk(posts, per);
    page = page < 0 ? 1 : page;
    const previousPage = page === 1 ? 1 : page - 1;
    const nextPage = page > chunked.length ? chunked.length : page + 1;

    const data = {
      posts: page <= chunked.length ? chunked[page - 1] : [],
      page,
      previousPage,
      nextPage,
    };

    res.view("src/views/posts/index", data);
  });

  app.post("/posts", (req, res) => {
    const post = {
      title: req.body.title,
      body: req.body.body,
      id: generateId(),
    };
    posts.push(post);
    res.redirect("/posts");
  });

  app.get("/posts/:id", (req, res) => {
    const post = posts.find(({ id }) => id === req.params.id);
    if (!post) {
      return res.status(404).send("Post not found");
    }
    res.view("src/views/posts/show", { post });
  });
};