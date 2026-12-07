const UPSTREAM = 'https://donglin-portfolio.lidonglin159753.workers.dev/api/track';

export async function onRequest(context) {
  const { request } = context;
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': request.headers.get('origin') || 'https://lidonglin.com.cn',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Cache-Control': 'no-store',
      },
    });
  }
  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const headers = new Headers();
  headers.set('Content-Type', request.headers.get('content-type') || 'application/json');
  const ua = request.headers.get('user-agent');
  if (ua) headers.set('User-Agent', ua);
  const origin = request.headers.get('origin');
  if (origin) headers.set('Origin', origin);
  const clientIp =
    request.headers.get('eo-connecting-ip') ||
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    '';
  if (clientIp) headers.set('X-Forwarded-For', clientIp);

  const body = await request.text();
  try {
    const resp = await fetch(UPSTREAM, { method: 'POST', headers, body });
    return new Response(null, {
      status: resp.status === 204 ? 204 : resp.status,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  }
}
