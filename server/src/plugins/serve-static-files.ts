import fastifyPlugin from 'fastify-plugin';

export const SERVE_ROBOTS_PLUGIN_ID = 'serve-robots';

export const serveStaticFilesPlugin = fastifyPlugin(
  async (app) => {
    app.get('/robots.txt', async (_, reply) => reply.redirect('https://cdn.nav.no/klage/klang/assets/robots.txt', 301));
    app.get('/favicon.ico', async (_, reply) =>
      reply.redirect('https://cdn.nav.no/klage/klang/assets/favicon.ico', 301),
    );
    // iOS requests size and precomposed variants, e.g. `/apple-touch-icon-120x120-precomposed.png`.
    app.get('/:icon(^apple-touch-icon[\\dx-]*(precomposed)?\\.png$)', async (_, reply) =>
      reply.redirect('https://cdn.nav.no/klage/klang/assets/apple-touch-icon.png', 301),
    );
    // Google checks for Android app links. An empty list means no associated apps.
    app.get('/.well-known/assetlinks.json', async (_, reply) =>
      reply.header('cache-control', 'public, max-age=86400').send([]),
    );
  },
  { fastify: '5', name: SERVE_ROBOTS_PLUGIN_ID },
);
