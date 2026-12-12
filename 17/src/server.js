import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import formbody from "@fastify/formbody";
import fastifyCookie from "@fastify/cookie";
import session from "@fastify/session";
import flash from "@fastify/flash";
import addRoutes from "./routes/index.js";

export default async () => {
  const app = fastify();

  await app.register(view, { engine: { pug } });
  await app.register(formbody);
  await app.register(fastifyCookie);

  await app.register(session, {
    secret: "a secret with minimum length of 32 characters",
    cookie: {
      secure: false,
    },
  });

  await app.register(flash);

  app.decorateReply("render", function (template, data = {}) {
    return this.view(template, {
      ...data,
      flash: {
        success: this.flash("success"),
        warning: this.flash("warning"),
        info: this.flash("info"),
      },
    });
  });

  app.get("/", (req, res) => {
    const { username } = req.session;
    res.render("src/views/index", { username });
  });

  addRoutes(app);

  return app;
};