import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import formbody from "@fastify/formbody";
import yup from "yup";
import { generateId } from "./utils.js";

export default async () => {
  const app = fastify();

  const articles = [];

  await app.register(view, { engine: { pug } });
  await app.register(formbody);

  app.get("/", (req, res) => res.view("src/views/index"));

  app.get("/articles", (req, res) => {
    res.view("src/views/articles/index", { articles });
  });

  // BEGIN (write your solution here)
  app.get("/articles/new", (req, res) => {
    return res.view("src/views/articles/new", { title: "", text: "", errors: [] });
  });

  app.post("/articles", async (req, res) => {
    const { title, text } = req.body;

    
    const schema = yup.object().shape({
      title: yup
        .string()
        .min(2, "Название не должно быть короче двух символов")
        .test(
          "unique-title",
          "Статья с таким названием уже существует",
          (value) => !articles.some((article) => article.title === value)
        ),
      text: yup
        .string()
        .min(10, "Статья должна быть не короче 10 символов"),
    });

    try {
      await schema.validate({ title, text }, { abortEarly: false });
    } catch (err) {
      
      return res.view("src/views/articles/new", {
        title,
        text,
        errors: err.errors,
      });
    }

    
    articles.push({
      id: generateId(),
      title,
      text,
    });

    
    return res.redirect("/articles");
  });
  // END

  app.get("/articles/:id", (req, res) => {
    const article = articles.find(({ id }) => id === req.params.id);

    if (!article) {
      return res.status(404).send("article not found");
    }

    return res.view("src/views/articles/show", { article });
  });

  return app;
};
