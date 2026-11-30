import { afterEach, describe, expect, it, mock, spyOn } from 'bun:test';
import { mockLogger, testLogger } from '@app/test/mock-logger';
import Fastify from 'fastify';

process.env.NAIS_CLUSTER_NAME = 'local';

mockLogger();

const { frontendLogPlugin } = await import('@app/plugins/frontend-log/frontend-log');

const buildApp = async () => {
  const app = Fastify();
  await app.register(frontendLogPlugin);

  return app;
};

const createEvent = (level: string) => ({
  session_id: 'session',
  level,
  client_timestamp: 0,
  is_logged_in: true,
  client_version: 'version',
  session_time: 0,
  session_time_formatted: '0:00:00.000',
  route: '/nb',
  message: 'Message',
  type: 'navigation',
});

describe('frontend-log', () => {
  afterEach(() => {
    mock.restore();
  });

  it.each(['/frontend-log', '/frontend-team-log'])('should log %s events at the given level', async (url) => {
    const app = await buildApp();

    for (const level of ['debug', 'info', 'warn', 'error'] as const) {
      const spy = spyOn(testLogger, level);

      const res = await app.inject({ method: 'POST', url, payload: createEvent(level) });

      expect(res.statusCode).toBe(200);
      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy.mock.calls[0]?.[0]).toMatchObject({ msg: 'Message' });
    }
  });

  it('should reject unknown levels', async () => {
    const app = await buildApp();

    const res = await app.inject({ method: 'POST', url: '/frontend-log', payload: createEvent('constructor') });

    expect(res.statusCode).toBe(400);
  });
});
