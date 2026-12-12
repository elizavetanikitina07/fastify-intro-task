import _ from "lodash";
import fastify from "fastify";
import getUsers from "./utils.js";

export default () => {
  const app = fastify();

  const users = getUsers();

  // BEGIN (write your solution here)
  app.get("/users", async (request, reply) => {
    const { page = 1, per = 5 } = request.query;

    const currentPage = Number(page);
    const perPage = Number(per);

    const start = (currentPage - 1) * perPage;
    const end = start + perPage;

    const paginatedUsers = _.slice(users, start, end);

    return paginatedUsers;
  });
  // END

  return app;
};
