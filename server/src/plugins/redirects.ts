import { getNavKlageUrl } from '@app/config/env';
import { LOWER_CASE_INNSENDINGSYTELSER } from '@app/innsendingsytelser';
import { getLogger } from '@app/logger';
import { COMMON_STEPS, LANGUAGES } from '@app/plugins/serve-index/segments';
import type { FastifyReply, FastifyRequest } from 'fastify';
import fastifyPlugin from 'fastify-plugin';

export const REDIRECTS_PLUGIN_ID = 'redirects';

const YTELSER = new Set(LOWER_CASE_INNSENDINGSYTELSER);

// Returns the known language rather than the user input, so the redirect path can never point to another host.
const getLanguage = (lang: string) => LANGUAGES.find((l) => l === lang.toLowerCase());

const log = getLogger('redirects-plugin');

// Pages on nav.no that are requested from klage.nav.no, e.g. through relative links in Dekoratøren's consent banner.
const NAV_NO_PATHS = ['/informasjonskapsler', '/informasjonskapsler/en', '/personvernombudet'];

const getQuery = (url: string): string => {
  const index = url.indexOf('?');
  return index === -1 ? '' : url.slice(index);
};

interface LegacyParams {
  lang: string;
  type: string;
  ytelseOrTema: string;
  '*'?: string;
}

const redirectHandler = (req: FastifyRequest<{ Params: LegacyParams }>, reply: FastifyReply) => {
  const { type, ytelseOrTema } = req.params;
  const rest = req.params['*'] ?? '';
  const lang = getLanguage(req.params.lang);
  const lowerCaseYtelseOrTema = ytelseOrTema.toLowerCase();

  // Prevents open redirects, e.g. `/%2Fexample.org/...` redirecting to `//example.org/...`.
  if (lang === undefined) {
    return reply.callNotFound();
  }

  if (YTELSER.has(lowerCaseYtelseOrTema)) {
    return redirect(req, reply, lang, type, lowerCaseYtelseOrTema, rest);
  }

  const [firstSegment, ...remaining] = rest.split('/');

  if (firstSegment !== undefined && YTELSER.has(firstSegment.toLowerCase())) {
    return redirect(req, reply, lang, type, firstSegment.toLowerCase(), remaining.join('/'));
  }

  return reply.callNotFound();
};

const redirect = (
  req: FastifyRequest,
  reply: FastifyReply,
  lang: string,
  type: string,
  ytelse: string,
  rest: string,
) => {
  const suffix = rest ? `/${rest}` : '';
  const redirectPath = `/${lang}/${type}/${ytelse}${suffix}${getQuery(req.url)}`;

  log.info({ msg: 'Redirecting legacy path', data: { from_path: req.url, to_path: redirectPath } });

  return reply.redirect(redirectPath);
};

interface EttersendelseKlageParams {
  lang: string;
  ytelse: string;
  step?: string;
}

const isStep = (step: string): boolean => COMMON_STEPS.some((s) => s === step);

const ettersendelseKlageRedirectHandler = (
  req: FastifyRequest<{ Params: EttersendelseKlageParams }>,
  reply: FastifyReply,
) => {
  const { ytelse, step } = req.params;
  const lang = getLanguage(req.params.lang);
  const lowerCaseYtelse = ytelse.toLowerCase();
  const lowerCaseStep = step?.toLowerCase();

  if (lang === undefined || !YTELSER.has(lowerCaseYtelse) || (lowerCaseStep !== undefined && !isStep(lowerCaseStep))) {
    return reply.callNotFound();
  }

  const stepSuffix = lowerCaseStep === undefined ? '' : `/${lowerCaseStep}`;
  const redirectPath = `/${lang}/ettersendelse/${lowerCaseYtelse}${stepSuffix}${getQuery(req.url)}`;

  log.info({ msg: 'Redirecting legacy ettersendelse path', data: { from_path: req.url, to_path: redirectPath } });

  return reply.redirect(redirectPath);
};

export const redirectsPlugin = fastifyPlugin(
  async (app) => {
    for (const lang of LANGUAGES) {
      app.get(`/${lang}`, async (_, reply) => reply.redirect(getNavKlageUrl(lang), 302));
    }

    for (const path of NAV_NO_PATHS) {
      app.get(path, async (_, reply) => reply.redirect(`https://www.nav.no${path}`, 302));
    }

    app.get('/:lang/ettersendelse/klage/:ytelse', ettersendelseKlageRedirectHandler);
    app.get('/:lang/ettersendelse/klage/:ytelse/:step', ettersendelseKlageRedirectHandler);
    app.get('/:lang/:type/uinnlogget/:ytelseOrTema', redirectHandler);
    app.get('/:lang/:type/uinnlogget/:ytelseOrTema/*', redirectHandler);
    app.get('/:lang/:type/ny/:ytelseOrTema', redirectHandler);
    app.get('/:lang/:type/ny/:ytelseOrTema/*', redirectHandler);
  },
  { fastify: '5', name: REDIRECTS_PLUGIN_ID },
);
