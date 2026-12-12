import getUsers, { decrypt } from '../utils.js';

const users = getUsers();

export default async (fastify) => {
  fastify.get('/sessions/new', async (req, reply) => {
    return reply.view('src/views/sessions/new', { error: null });
  });

  fastify.post('/sessions', async (req, reply) => {
    const { username, password } = req.body;
    const user = users.find((u) => u.username === username);

    if (!user || decrypt(user.password) !== password) {
      return reply.code(422).view('src/views/sessions/new', {
        error: 'Wrong username or password',
      });
    }

    req.session.username = user.username;
    return reply.redirect('/');
  });

  fastify.post('/sessions/delete', async (req, reply) => {
    req.session.destroy();
    return reply.redirect('/');
  });
};