import fastify from "fastify";
import view from "@fastify/view";
import pug from "pug";
import getUsers from "./utils.js";

export default async () => {
  const app = fastify();

  const users = getUsers();

  await app.register(view, {
    engine: { pug },
    root: "src/views",
  });

  app.get("/users", async (request, reply) => {
    return reply.view("users/index.pug", { users });
  });

  app.get("/users/:id", async (request, reply) => {
    const { id } = request.params;
    const user = users.find((u) => u.id === id);

    if (!user) {
      return reply.code(404).type("text/plain").send("User not found");
    }

    return reply.view("users/show.pug", { user });
  });

  return app;
};