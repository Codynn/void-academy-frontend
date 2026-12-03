"use client";

import { useEffect } from "react";

const INTERACTION_EVENTS = ["pointerdown", "keydown", "scroll", "touchstart"];
const MAX_WAIT_MS = 8000;

// Clarity records DOM mutations continuously, which keeps the main thread busy. Start it
// only after the first user interaction (or after MAX_WAIT_MS), never during page load.
const MicrosoftClarity = () => {
  useEffect(() => {
    const envId = process.env.NEXT_PUBLIC_MICROSOFT_CLARITY;
    if (!envId) return;
    const projectId: string = envId;

    let started = false;
    const cleanup = () => {
      INTERACTION_EVENTS.forEach((e) => window.removeEventListener(e, start));
      clearTimeout(timer);
    };

    function start() {
      if (started) return;
      started = true;
      cleanup();
      (function (c: any, l: Document, a: string, r: string, i: string) {
        c[a] =
          c[a] ||
          function (...args: unknown[]) {
            (c[a].q = c[a].q || []).push(args);
          };
        const t = l.createElement(r) as HTMLScriptElement;
        t.async = true;
        t.src = "https://www.clarity.ms/tag/" + i;
        const y = l.getElementsByTagName(r)[0];
        y.parentNode?.insertBefore(t, y);
      })(window, document, "clarity", "script", projectId);
    }

    INTERACTION_EVENTS.forEach((e) =>
      window.addEventListener(e, start, { once: true, passive: true }),
    );
    const timer = setTimeout(start, MAX_WAIT_MS);

    return cleanup;
  }, []);

  return null;
};

export default MicrosoftClarity;
