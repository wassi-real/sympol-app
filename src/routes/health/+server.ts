/** Railway health check. Anonymous, no redirect. */
export function GET() {
	return new Response('ok', {
		headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' }
	});
}
