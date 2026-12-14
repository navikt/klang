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
  },
  { fastify: '5', name: SERVE_ROBOTS_PLUGIN_ID },
);
