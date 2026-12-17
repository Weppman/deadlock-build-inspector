// Answers: errors, reading JSON, and the small web page that streamers see.

/** An error whose text is meant for the streamer. */
export class Problem extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const LONGEST = 4096;

/** Read a small JSON object from the request. */
export async function readJson(request) {
  if (Number(request.headers.get('Content-Length')) > LONGEST) {
    throw new Problem(413, 'That message is too long.');
  }
  const text = await request.text();
  if (text.length > LONGEST) {
    throw new Problem(413, 'That message is too long.');
  }
  try {
    const value = JSON.parse(text);
    if (value && typeof value === 'object') {
      return value;
    }
  } catch {
    // handled below
  }
  throw new Problem(400, 'That message is not valid.');
}

export function page(title, text, status = 200) {
  const safe = (value) => value.replace(/[&<>"]/g, (letter) => `&#${letter.charCodeAt(0)};`);
  const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safe(title)}</title>
<style>
  body { margin: 15vh auto; max-width: 30rem; padding: 0 1.5rem; background: #0f1a18; color: #f3ead6; font: 17px/1.5 system-ui, sans-serif; }
  h1 { font-size: 1.6rem; }
</style>
<h1>${safe(title)}</h1>
<p>${safe(text)}</p>
`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
    },
  });
}
