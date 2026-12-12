// src/server.js
import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import formbody from "@fastify/formbody";
import addRoutes from "./routes/index.js";

export default async () => {
  const app = fastify();

  await app.register(view, { engine: { pug } });
  
  // Важно: formbody НЕ должен ломать JSON.
  // Добавляем парсер JSON ДО formbody (или вместо него для JSON)
  app.addContentTypeParser('application/json', { parseAs: 'string' }, (req, body, done) => {
    try {
      done(null, JSON.parse(body));
    } catch (err) {
      done(err, undefined);
    }
  });

  await app.register(formbody);

  app.get("/", (req, res) => res.view("src/views/index"));
  addRoutes(app);

  return app;
};