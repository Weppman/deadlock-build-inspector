// Signing and hashing, with the functions that are built into Workers.

const encoder = new TextEncoder();

export function toBase64Url(bytes) {
  const letters = String.fromCharCode(...new Uint8Array(bytes));
  return btoa(letters).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function fromBase64(text) {
  const letters = atob(text.replaceAll('-', '+').replaceAll('_', '/'));
  return Uint8Array.from(letters, (letter) => letter.charCodeAt(0));
}

export function randomText() {
  return toBase64Url(crypto.getRandomValues(new Uint8Array(32)));
}

export async function hash(text) {
  return toBase64Url(await crypto.subtle.digest('SHA-256', encoder.encode(text)));
}

function importKey(bytes) {
  return crypto.subtle.importKey('raw', bytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

// Notes to ourselves ---------------------------------------------------------------------
// During a login the server gives data to the browser and gets it back later. The signature
// shows that nobody changed it, so the server does not have to remember anything.

/** `kind` stops a note made for one purpose from being used for another. */
export async function signNote(secret, kind, data, seconds) {
  const content = toBase64Url(encoder.encode(JSON.stringify({ ...data, kind, until: Date.now() + seconds * 1000 })));
  const key = await importKey(encoder.encode(secret));
  return `${content}.${toBase64Url(await crypto.subtle.sign('HMAC', key, encoder.encode(content)))}`;
}

/** Returns the data, or null when the note is wrong or too old. */
export async function readNote(secret, kind, note) {
  try {
    const [content, signature] = note.split('.');
    const key = await importKey(encoder.encode(secret));
    if (!(await crypto.subtle.verify('HMAC', key, fromBase64(signature), encoder.encode(content)))) {
      return null;
    }
    const data = JSON.parse(new TextDecoder().decode(fromBase64(content)));
    return data.kind === kind && data.until > Date.now() ? data : null;
  } catch {
    return null;
  }
}

// Passes for Twitch ----------------------------------------------------------------------

/** A JWT signed with the extension's Key. It shows Twitch that the extension itself is asking. */
export async function signPass(key, claims) {
  const parts = [{ alg: 'HS256', typ: 'JWT' }, claims];
  const content = parts.map((part) => toBase64Url(encoder.encode(JSON.stringify(part)))).join('.');
  const signature = await crypto.subtle.sign('HMAC', await importKey(fromBase64(key)), encoder.encode(content));
  return `${content}.${toBase64Url(signature)}`;
}
