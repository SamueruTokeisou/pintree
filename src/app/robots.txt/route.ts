export function GET() { return new Response('User-agent: *\nAllow: /$\nAllow: /_next/static/\nAllow: /site-icons/\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain' } }); }
