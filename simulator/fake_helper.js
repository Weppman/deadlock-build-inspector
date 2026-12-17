'use strict';

// Stands in for Twitch's own helper script. The page around it (simulator.js) decides
// what happens, and calls these functions.
const callbacks = { context: [], broadcast: [], authorized: [] };
window.Twitch = {
  ext: {
    onAuthorized: (callback) => callbacks.authorized.push(callback),
    onContext: (callback) => callbacks.context.push(callback),
    onVisibilityChanged: () => {},
    onHighlightChanged: () => {},
    onError: () => {},
    viewer: { role: 'viewer' },
    send: () => {},
    listen: (target, callback) => callbacks[target].push(callback),
  },
};
window.pretend = {
  authorize: (user) => callbacks.authorized.forEach((callback) => callback(user)),
  context: (context) => callbacks.context.forEach((callback) => callback(context, Object.keys(context))),
  message: (text) => callbacks.broadcast.forEach((callback) => callback('broadcast', 'application/json', text)),
};
parent.postMessage('extension ready', location.origin);
