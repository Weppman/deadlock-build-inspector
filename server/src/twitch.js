// Everything we ask Twitch.

import { Problem } from './replies.js';
import { signPass } from './signing.js';

// Only the tests set these two, to use a pretend Twitch.
const loginSite = (env) => env.TWITCH_LOGIN ?? 'https://id.twitch.tv';
const apiSite = (env) => env.TWITCH_API ?? 'https://api.twitch.tv';

// Logging in -----------------------------------------------------------------------------

export function loginAddress(env, callback, state) {
  const address = new URL('/oauth2/authorize', loginSite(env));
  address.search = new URLSearchParams({
    response_type: 'code',
    client_id: env.LOGIN_CLIENT_ID,
    redirect_uri: callback,
    scope: '', // we only want to know who it is
    force_verify: 'true', // show which account it is, so nobody connects the wrong one
    state,
  });
  return address.href;
}

/** Swap the code from Twitch for the user's ID and name. */
export async function askWhoLoggedIn(env, code, callback) {
  const app = { client_id: env.LOGIN_CLIENT_ID };
  const reply = await fetch(`${loginSite(env)}/oauth2/token`, {
    method: 'POST',
    body: new URLSearchParams({
      ...app,
      client_secret: env.LOGIN_SECRET,
      code,
      grant_type: 'authorization_code',
      redirect_uri: callback,
    }),
  });
  if (!reply.ok) {
    console.error(`Twitch login: ${reply.status} ${await reply.text()}`);
    throw new Problem(502, 'Twitch did not accept this login. Press Connect with Twitch in OBS again.');
  }
  const { access_token: token } = await reply.json();
  const check = await fetch(`${loginSite(env)}/oauth2/validate`, { headers: { Authorization: `OAuth ${token}` } });
  if (!check.ok) {
    throw new Problem(502, 'Twitch did not say who logged in. Press Connect with Twitch in OBS again.');
  }
  const user = await check.json();
  // We do not need Twitch's token any more, so give it back.
  await fetch(`${loginSite(env)}/oauth2/revoke`, { method: 'POST', body: new URLSearchParams({ ...app, token }) });
  return { id: user.user_id, name: user.login };
}

// Sending items --------------------------------------------------------------------------

/** Everyone who is watching gets this at once. */
export function sendToViewers(env, channel, message) {
  const body = { target: ['broadcast'], broadcaster_id: channel, message };
  const extra = { channel_id: channel, pubsub_perms: { send: ['broadcast'] } };
  return callTwitch(env, 'POST', 'pubsub', body, extra);
}

/** Viewers get this when the extension opens ("Configuration Service"). */
export function saveForNewViewers(env, channel, message) {
  const body = {
    extension_id: env.EXTENSION_CLIENT_ID,
    segment: 'developer',
    broadcaster_id: channel,
    content: message,
  };
  return callTwitch(env, 'PUT', 'configurations', body);
}

async function callTwitch(env, method, path, body, extraClaims = {}) {
  const pass = await signPass(env.EXTENSION_KEY, {
    exp: Math.floor(Date.now() / 1000) + 180,
    user_id: env.EXTENSION_OWNER_ID,
    role: 'external',
    ...extraClaims,
  });
  const reply = await fetch(`${apiSite(env)}/helix/extensions/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${pass}`,
      'Client-Id': env.EXTENSION_CLIENT_ID,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (reply.ok) {
    return;
  }
  console.error(`Twitch ${path}: ${reply.status} ${await reply.text()}`);
  if (reply.status === 429) {
    throw new Problem(429, 'Twitch asked us to slow down. Trying again shortly.');
  }
  if ([401, 403, 404].includes(reply.status)) {
    throw new Problem(502, "Twitch did not accept the extension. Its owner should check the server's Key and Client ID.");
  }
  throw new Problem(502, `Twitch refused the items (${reply.status}).`);
}
