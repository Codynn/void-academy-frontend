"use client";

import { useEffect } from "react";

// Reports this visit's referrer + UTM params once per browser session.
// Mounted once in the root layout (like MicrosoftClarity) — renders
// nothing, runs after hydration via useEffect, and the report itself is a
// non-blocking, best-effort fetch. None of this can affect what gets
// rendered or what a crawler sees (crawlers are handled separately, in
// middleware.ts, since they often don't run client JS at all).
const TrafficBeacon = ({
  apiBaseUrl,
  site,
}: {
  apiBaseUrl: string;
  site: string;
}) => {
  useEffect(() => {
    try {
      const key = `traffic-beacon-sent:${site}`;
      if (sessionStorage.getItem(key)) return;

      const params = new URLSearchParams(window.location.search);
      const payload = {
        site,
        path: window.location.pathname,
        referrer: document.referrer || undefined,
        utmSource: params.get("utm_source") || undefined,
        utmMedium: params.get("utm_medium") || undefined,
        utmCampaign: params.get("utm_campaign") || undefined,
        utmTerm: params.get("utm_term") || undefined,
        utmContent: params.get("utm_content") || undefined,
        userAgent: navigator.userAgent,
      };

      // keepalive lets this survive immediate navigation/unload.
      fetch(`${apiBaseUrl}/analytics/traffic`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      })
        .then(() => sessionStorage.setItem(key, "1"))
        .catch(() => {});
    } catch {
      // Never let analytics capture break the page.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
};

export default TrafficBeacon;
