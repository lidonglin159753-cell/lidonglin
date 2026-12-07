const UPSTREAM = 'https://donglin-portfolio.lidonglin159753.workers.dev/api/stats';

export async function onRequest(context) {
  const { request } = context;
  const incomingUrl = new URL(request.url);
  const targetUrl = UPSTREAM + incomingUrl.search;

  const headers = new Headers();
  const keyHeader = request.headers.get('x-stats-key');
  if (keyHeader) headers.set('X-Stats-Key', keyHeader);

  const resp = await fetch(targetUrl, { method: 'GET', headers });
  const text = await resp.text();
  return new Response(text, {
    status: resp.status,
    headers: {
      'Content-Type': resp.headers.get('content-type') || 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
