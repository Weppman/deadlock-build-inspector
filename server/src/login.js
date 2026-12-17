// "Connect with Twitch".
//
//   1. The program on the streamer's PC makes a random word, keeps it, and opens /connect with
//      the word's hash (the "challenge").
//   2. We send the browser to Twitch. Twitch sends it back to /callback with a code.
//   3. We ask Twitch whose code that is, and send the browser to the program on the PC with a
//      ticket that names the channel.
//   4. The program swaps the ticket for a token at /token. It has to show the random word, so a
//      ticket is useless to anybody else.

import { page, Problem, readJson } from './replies.js';
import { hash, readNote, signNote } from './signing.js';
import { addStreamer } from './streamers.js';
import { askWhoLoggedIn, loginAddress } from './twitch.js';

const SECONDS_TO_LOG_IN = 600;
const SECONDS_TO_USE_TICKET = 120;

/** GET /connect?challenge=...&port=... */
export async function startLogin(request, env) {
  const url = new URL(request.url);
  const challenge = url.searchParams.get('challenge') ?? '';
  const port = Number(url.searchParams.get('port'));
  if (!/^[\w-]{43}$/.test(challenge) || !Number.isInteger(port) || port < 1024 || port > 65535) {
    throw new Problem(400, 'Start from the Connect with Twitch button in OBS.');
  }
  const state = await signNote(env.LOGIN_SECRET, 'login', { challenge, port }, SECONDS_TO_LOG_IN);
  return Response.redirect(loginAddress(env, `${url.origin}/callback`, state), 302);
}

/** GET /callback?code=...&state=... */
export async function finishLogin(request, env) {
  const url = new URL(request.url);
  if (url.searchParams.get('error')) {
    return page('Not connected', 'You cancelled the login. Press Connect with Twitch in OBS to try again.');
  }
  const login = await readNote(env.LOGIN_SECRET, 'login', url.searchParams.get('state') ?? '');
  if (!login) {
    throw new Problem(400, 'This login took too long. Press Connect with Twitch in OBS again.');
  }
  const user = await askWhoLoggedIn(env, url.searchParams.get('code') ?? '', `${url.origin}/callback`);
  const data = { channel: user.id, name: user.name, challenge: login.challenge };
  const ticket = await signNote(env.LOGIN_SECRET, 'ticket', data, SECONDS_TO_USE_TICKET);
  // 127.0.0.1 is the streamer's own PC, where the program is waiting.
  return Response.redirect(`http://127.0.0.1:${login.port}/connected?ticket=${ticket}`, 302);
}

/** POST /token {ticket, word} */
export async function giveToken(request, env) {
  const { ticket, word } = await readJson(request);
  const data = await readNote(env.LOGIN_SECRET, 'ticket', String(ticket));
  if (!data || (await hash(String(word))) !== data.challenge) {
    throw new Problem(403, 'This login is not valid any more. Press Connect with Twitch again.');
  }
  return Response.json({ token: await addStreamer(env.DB, data.channel), name: data.name });
}
