// Runs in front of the static site on Cloudflare Workers.
// Sends every visitor and crawler to one address, https://salman-khalid.com,
// so search engines index a single copy of each page:
//   http://salman-khalid.com, http://www.salman-khalid.com and
//   https://www.salman-khalid.com get a permanent (301) redirect.
// Everything else is served from the built site in _site, where the
// rules in src/static/_redirects still apply.
const CANONICAL_HOST = "salman-khalid.com";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isWww = url.hostname === "www." + CANONICAL_HOST;
    const isPlainHttp = url.hostname === CANONICAL_HOST && url.protocol === "http:";

    if (isWww || isPlainHttp) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
