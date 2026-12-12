import { generateToken, buildIdGenerator } from "../utils.js";

export default (app) => {
  const users = [];

  const generateId = buildIdGenerator();

  app.get("/users/new", (req, res) => res.view("src/views/users/new"));

  // BEGIN (write your solution here)

  app.post("/users", (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    const newUser = {
      id: generateId(),
      firstName,
      lastName,
      email,
      password,
      token: generateToken(),
    };

    users.push(newUser);

    res.setCookie("token", newUser.token, { path: "/" });

    return res.redirect(`/users/${newUser.id}`);
  });

  app.get("/users/:id", (req, res) => {
    const user = users.find((u) => u.id === req.params.id);
    const cookieToken = req.cookies.token;

    if (!user || user.token !== cookieToken) {
      return res.status(404).send("User not found");
    }

    return res.view("src/views/users/show", { user });
  });

  // END
};