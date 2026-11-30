import { NextResponse, userAgent, type NextRequest } from "next/server";
import { projects } from "@/data/content";
import { DEVICE_COOKIE, deviceFromUserAgent, isDevice, MOBILE_ROUTE } from "@/lib/device";

/** Known case studies. Anything else under /work answers a real 404 (see below). */
const SLUGS = new Set(projects.map((project) => project.slug));
/** No route matches this path, so Next renders app/not-found with a 404 status. */
const NOT_FOUND_PATH = "/_not-found-work";

/**
 * Two jobs, both before the CDN cache:
 *
 * 1. "/" serves the right experience on the first response, with no redirect:
 *    phones / tablets → REWRITE to /m (the Data Core); everyone else → the desktop journey.
 *    The URL stays "/". The cookie (written by DeviceSwitch when the browser finds the guess was
 *    wrong: iPads that say "Mac", "Desktop site" mode, foldables, resizing) wins over the user agent.
 *    Caching: both "/" and "/m" stay fully static. On Vercel the proxy runs BEFORE the CDN cache,
 *    so the cache only ever sees the two rewritten paths: it varies by device type (2 entries),
 *    not by user agent. Static HTML is sent with `max-age=0, must-revalidate`, so a browser always
 *    comes back through the proxy and can't reuse the other device's page.
 *    Client-side navigations to "/" (RSC requests) are normalised to "/" before they reach the
 *    proxy, so they get the same rewrite.
 *
 * 2. Unknown /work/<slug> → a real 404. The case-study page reads its slug inside <Suspense>
 *    (that keeps navigation instant), so by the time it calls notFound() the 200 status is
 *    already sent. Checking the slug here gives search engines and old links a true 404.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/work/")) {
    const slug = pathname.slice("/work/".length).replace(/\/$/, "");
    return SLUGS.has(slug) ? NextResponse.next() : NextResponse.rewrite(new URL(NOT_FOUND_PATH, request.url));
  }

  const cookie = request.cookies.get(DEVICE_COOKIE)?.value;
  const device = isDevice(cookie) ? cookie : deviceFromUserAgent(userAgent(request).device.type);
  let response = NextResponse.next();
  if (device === "mobile") {
    const url = request.nextUrl.clone(); // keeps any query string
    url.pathname = MOBILE_ROUTE;
    response = NextResponse.rewrite(url);
  }
  response.headers.set("x-device", device);
  return response;
}

export const config = {
  matcher: ["/", "/work/:slug"],
};
