/** Crawlers, scanners, link previews and HTTP clients that identify themselves. Based on 404s in prod. */
const BOT_USER_AGENT_REGEX =
  /bot|crawl|spider|scan|check|preview|headless|externalhit|^curl|^wget|python|go-http|java\/|GoogleAssociationService|GoogleOther|SFDC-Callout|maalfrid|PersonalAgent/i;

export const isBot = (userAgent: string | undefined): boolean =>
  userAgent === undefined || userAgent.length === 0 || BOT_USER_AGENT_REGEX.test(userAgent);
