// Production start for Railway. adapter-node reads these when the server loads.
// Railway sets PORT. A 2 MB logo or avatar needs more than the 512 KB default.
process.env.HOST ??= '0.0.0.0';
process.env.BODY_SIZE_LIMIT ??= '3M';

await import('../build/index.js');
