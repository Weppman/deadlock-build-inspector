// The server. It does two things:
//   1. Log a streamer in with Twitch and give their PC a token (login.js).
//   2. Pass the items from that PC on to Twitch (builds.js).
// It never sees a picture, and viewers never connect to it.

import { receiveBuild } from './builds.js';
import { finishLogin, giveToken, startLogin } from './login.js';
import { page, Problem } from './replies.js';

const routes = {
  'GET /': () => page('Build Inspector', 'The server is running. Press Connect with Twitch in OBS.'),
  'GET /connect': startLogin,
  'GET /callback': finishLogin,
  'POST /token': giveToken,
  'POST /build': receiveBuild,
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const route = routes[`${request.method} ${pathname}`];
    const forPeople = request.method === 'GET'; // the PC only uses POST
    try {
      if (!route) {
        throw new Problem(404, 'There is nothing here.');
      }
      return await route(request, env);
    } catch (error) {
      if (!(error instanceof Problem)) {
        console.error(error);
      }
      const status = error instanceof Problem ? error.status : 500;
      const text = error instanceof Problem ? error.message : 'Something went wrong on the server.';
      return forPeople ? page('That did not work', text, status) : Response.json({ error: text }, { status });
    }
  },
};
