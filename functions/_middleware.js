// Send every visitor and crawler to one address, https://salman-khalid.com,
// so search engines index a single copy of each page.
// http://salman-khalid.com, http://www.salman-khalid.com and
// https://www.salman-khalid.com all get a permanent (301) redirect.
const CANONICAL_HOST = "salman-khalid.com";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isWww = url.hostname === "www." + CANONICAL_HOST;
  const isPlainHttp = url.hostname === CANONICAL_HOST && url.protocol === "http:";

  if (isWww || isPlainHttp) {
    url.protocol = "https:";
    url.hostname = CANONICAL_HOST;
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
