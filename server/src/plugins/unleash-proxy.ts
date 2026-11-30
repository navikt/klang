import { isDeployed, NAIS_APP_NAME, NAIS_POD_NAME } from '@app/config/env';
import { getTraceContext } from '@app/helpers/trace-context';
import { getLogger } from '@app/logger';
import type { TypeBoxTypeProvider } from '@fastify/type-provider-typebox';
import fastifyPlugin from 'fastify-plugin';
import { Type } from 'typebox';

const log = getLogger('unleash-proxy-plugin');

/** No dots or slashes, to prevent path traversal on the Unleash proxy. */
const TOGGLE_NAME_PATTERN = '^[a-zA-Z0-9_-]+$';

export const unleashProxyPlugin = fastifyPlugin(
  async (app) => {
    app
      .withTypeProvider<TypeBoxTypeProvider>()
      .get(
        '/feature-toggle/:toggle',
        { schema: { params: Type.Object({ toggle: Type.String({ pattern: TOGGLE_NAME_PATTERN }) }) } },
        async (req, reply) => {
          const toggleResponse = await fetch(`${UNLEASH_PROXY_URL}/${encodeURIComponent(req.params.toggle)}`, {
            method: 'QUERY',
            body: JSON.stringify({ appName: NAIS_APP_NAME, podName: NAIS_POD_NAME }),
          });

          if (!toggleResponse.ok) {
            log.error({
              msg: 'Unleash proxy request failed',
              ...getTraceContext(req),
              client_version: req.client_version,
              data: {
                status: toggleResponse.status,
                statusText: await toggleResponse.text(),
                proxyVersion: toggleResponse.headers.get('App-Version'),
              },
            });

            return reply.status(500).send({ error: 'Failed to fetch feature toggle' });
          }

          const toggle = await toggleResponse.json();

          return reply.send(toggle);
        },
      );
  },
  { fastify: '5', name: 'unleash-proxy', dependencies: [] },
);

export const UNLEASH_PROXY_URL = isDeployed
  ? 'http://klage-unleash-proxy/features'
  : 'https://klang.intern.dev.nav.no/feature-toggle';
