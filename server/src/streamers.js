// The database: which token belongs to which channel.
// Only a hash of the token is kept, so the database alone is not enough to send anything.

import { hash, randomText } from './signing.js';

const TABLE = `CREATE TABLE IF NOT EXISTS streamers (
  channel_id TEXT PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE,
  connected_at TEXT NOT NULL
)`;

/** Make a new token for a channel. The channel's old token stops working. */
export async function addStreamer(db, channel) {
  const token = randomText();
  const add = `INSERT INTO streamers (channel_id, token_hash, connected_at) VALUES (?, ?, ?)
    ON CONFLICT (channel_id) DO UPDATE SET token_hash = excluded.token_hash, connected_at = excluded.connected_at`;
  await db.batch([
    db.prepare(TABLE),
    db.prepare(add).bind(channel, await hash(token), new Date().toISOString()),
  ]);
  return token;
}

/** The channel ID for a token, or null. */
export async function findChannel(db, token) {
  try {
    const query = db.prepare('SELECT channel_id FROM streamers WHERE token_hash = ?');
    return await query.bind(await hash(token)).first('channel_id');
  } catch (error) {
    if (String(error).includes('no such table')) {
      return null; // nobody has connected yet
    }
    throw error;
  }
}
