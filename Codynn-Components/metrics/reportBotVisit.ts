import type { NextRequest } from "next/server";
import { matchBot } from "./trafficSource";

// Call from middleware.ts on every page request. Detects known AI/search/
// social crawler user-agents (the traffic that skips client JS entirely, so
// TrafficBeacon.tsx never sees it) and reports the visit — fire-and-forget,
// via event.waitUntil so it can finish after the response is already sent.
// Never awaited in the request path, never mutates the request/response,
// so it cannot affect what's rendered or served (including to the crawler
// itself — critical for SEO/AI-visibility indexing to keep working).
export const reportBotVisit = (
  request: NextRequest,
  apiBaseUrl: string,
  site: string,
): Promise<void> | null => {
  const userAgent = request.headers.get("user-agent");
  const bot = matchBot(userAgent);
  if (!bot) return null;

  return fetch(`${apiBaseUrl}/analytics/traffic`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      site,
      path: request.nextUrl.pathname,
      userAgent,
    }),
  })
    .then(() => undefined)
    .catch(() => undefined);
};
