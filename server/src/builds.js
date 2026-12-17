// Receives a streamer's items and passes them on to their viewers.

import { Problem, readJson } from './replies.js';
import { findChannel } from './streamers.js';
import { saveForNewViewers, sendToViewers } from './twitch.js';

const SLOTS = 12;
const KEEP = 190; // seconds. The PC repeats the items every 60 seconds, so two may get lost

/** POST /build {ids, dx, dy, mode, when}, with the streamer's token. */
export async function receiveBuild(request, env) {
  const token = (request.headers.get('Authorization') ?? '').replace(/^Bearer /, '');
  const channel = token && (await findChannel(env.DB, token));
  if (!channel) {
    throw new Problem(401, 'This PC is not connected. Press Connect with Twitch in the sidebar.');
  }
  const message = JSON.stringify(checkBuild(await readJson(request)));
  // Both at once. Only the first one matters: the second is a service for late viewers.
  const [sent, saved] = await Promise.allSettled([
    sendToViewers(env, channel, message),
    saveForNewViewers(env, channel, message),
  ]);
  if (saved.status === 'rejected') {
    console.warn(`The build was not saved for new viewers: ${saved.reason.message}`);
  }
  if (sent.status === 'rejected') {
    throw sent.reason;
  }
  return Response.json({ sent: true, saved: saved.status === 'fulfilled' });
}

/** Copy only what we know, so nothing else can reach the viewers. */
function checkBuild({ ids, dx, dy, mode, when }) {
  const goodId = (id) => id === null || (Number.isSafeInteger(id) && id > 0);
  const good =
    Array.isArray(ids) && ids.length === SLOTS && ids.every(goodId) &&
    Number.isInteger(dx) && Math.abs(dx) <= 14 &&
    Number.isInteger(dy) && Math.abs(dy) <= 17 &&
    (mode === 'scan' || mode === 'clear') &&
    Number.isSafeInteger(when);
  if (!good) {
    throw new Problem(400, 'These items are not valid.');
  }
  return { protocol: 'build/1', ids, dx, dy, mode, when, keep: KEEP };
}
