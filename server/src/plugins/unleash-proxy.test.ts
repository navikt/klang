import { afterEach, describe, expect, it, mock, spyOn } from 'bun:test';
import { mockLogger } from '@app/test/mock-logger';
import Fastify from 'fastify';

process.env.NAIS_CLUSTER_NAME = 'local';

mockLogger();

const { UNLEASH_PROXY_URL, unleashProxyPlugin } = await import('@app/plugins/unleash-proxy');

const buildApp = async () => {
  const app = Fastify();
  await app.register(unleashProxyPlugin);

  return app;
};

const mockFetch = () =>
  spyOn(globalThis, 'fetch').mockImplementation(
    Object.assign(async () => Response.json({ enabled: true }), { preconnect: globalThis.fetch.preconnect }),
  );

describe('unleash-proxy', () => {
  afterEach(() => {
    mock.restore();
  });

  it('should proxy valid toggle names', async () => {
    const fetchSpy = mockFetch();
    const app = await buildApp();

    const res = await app.inject({ method: 'GET', url: '/feature-toggle/klang_some-toggle1' });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ enabled: true });
    expect(fetchSpy.mock.calls[0]?.[0]).toBe(`${UNLEASH_PROXY_URL}/klang_some-toggle1`);
  });

  it.each(['..%2F..%2Fadmin', 'some..toggle', 'some.toggle', 'some%2Ftoggle', 'some%3Ftoggle'])(
    'should respond with 400 for invalid toggle name %p',
    async (toggle) => {
      const fetchSpy = mockFetch();
      const app = await buildApp();

      const res = await app.inject({ method: 'GET', url: `/feature-toggle/${toggle}` });

      expect(res.statusCode).toBe(400);
      expect(fetchSpy).not.toHaveBeenCalled();
    },
  );
});
