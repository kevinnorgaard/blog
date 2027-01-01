// Vercel Function: renders every page with the built Angular SSR server.
// Static files are served from dist/blog/browser before requests get here.
const { reqHandler } = await import('../dist/blog/server/server.mjs');

export default reqHandler;
