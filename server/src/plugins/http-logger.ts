import { getDuration } from '@app/helpers/duration';
import { isBot } from '@app/helpers/is-bot';
import { getTraceContext } from '@app/helpers/trace-context';
import { type AnyObject, getLogger } from '@app/logger';
import { PROXY_VERSION_PLUGIN_ID } from '@app/plugins/proxy-version';
import { SERVE_INDEX_PLUGIN_ID } from '@app/plugins/serve-index/serve-index';
import fastifyPlugin from 'fastify-plugin';

export const HTTP_LOGGER_PLUGIN_ID = 'http-logger';

const QUERY_OR_FRAGMENT_REGEX = /[?#]/;

export const httpLoggerPlugin = fastifyPlugin(
  async (app) => {
    app.addHook('onResponse', async (req, res) => {
      const { url } = req;

      if (url.endsWith('/isAlive') || url.endsWith('/isReady') || url.endsWith('/metrics')) {
        return;
      }

      const { trace_id, span_id } = getTraceContext(req);
      const { client_version, startTime } = req;

      const responseTime = getDuration(startTime);
      const userAgent = req.headers['user-agent'];

      logHttpRequest({
        method: req.method,
        url,
        status_code: res.statusCode,
        trace_id,
        span_id,
        client_version,
        responseTime,
        request_content_length: req.headers['content-length'],
        request_content_type: req.headers['content-type'],
        response_content_length: res.getHeader('content-length'),
        response_content_type: res.getHeader('content-type'),
        referer: req.headers.referer?.split(QUERY_OR_FRAGMENT_REGEX, 1)[0],
        user_agent: userAgent,
        is_bot: isBot(userAgent),
      });
    });
  },
  {
    fastify: '5',
    name: HTTP_LOGGER_PLUGIN_ID,
    dependencies: [PROXY_VERSION_PLUGIN_ID, SERVE_INDEX_PLUGIN_ID],
  },
);

const httpLogger = getLogger('http');

interface HttpData extends AnyObject {
  method: string;
  url: string;
  status_code: number;
  trace_id: string | undefined;
  span_id: string | undefined;
  client_version: string | undefined;
  responseTime: number;
  is_bot: boolean;
}

const logHttpRequest = ({ trace_id, span_id, client_version, ...data }: HttpData) => {
  const msg = `Response ${data.status_code} ${data.method} ${data.url} ${data.responseTime}ms`;

  if (data.status_code >= 500) {
    httpLogger.error({ msg, trace_id, span_id, data, client_version });

    return;
  }

  // Client errors from bots, e.g. 404s from crawlers and scanners, are not actionable.
  if (data.status_code >= 400 && !data.is_bot) {
    httpLogger.warn({ msg, trace_id, span_id, data, client_version });

    return;
  }

  httpLogger.debug({ msg, trace_id, span_id, data, client_version });
};
