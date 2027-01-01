const upstream = 'https://comments.square33.top/';
const allowed = new Set(['https://square33.top', 'https://test.square33.top', 'https://www.square33.top']);

export async function onRequest({ request }) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  const fail = (status, message) => new Response(JSON.stringify({code:status, message}), {status, headers});
  if (request.method !== 'POST') return fail(405, 'POST required');
  const origin = request.headers.get('Origin');
  const target = new URL(request.url).origin;
  const site = request.headers.get('Sec-Fetch-Site');
  const referer = request.headers.get('Referer');
  let sameSite = origin === target;
  if (origin === null) {
    sameSite = site === 'same-origin';
    if (referer) {
      try {
        sameSite = new URL(referer).origin === target;
      } catch {
        sameSite = false;
      }
    }
  }
  if (!allowed.has(target) || !sameSite || (site && site !== 'same-origin')) {
    return fail(403, 'Invalid origin');
  }
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || '')) return fail(415, 'JSON required');
  if (Number(request.headers.get('Content-Length')) > 65536) return fail(413, 'Request too large');
  const body = await request.arrayBuffer();
  if (body.byteLength > 65536) return fail(413, 'Request too large');
  try {
    const response = await fetch(upstream, {
      method: 'POST', redirect: 'manual', body,
      headers: { 'Content-Type': 'application/json', Origin: 'https://square33.top' }
    });
    if (!response.ok) return fail(response.status === 429 ? 429 : 502, '评论服务暂时不可用');
    const data = await response.json();
    return new Response(JSON.stringify(data), {headers});
  } catch {
    return fail(502, '评论服务连接失败');
  }
}
