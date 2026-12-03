"use client";

import { useEffect } from "react";

export default function LocomotiveScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      const loco = new LocomotiveScroll({
        // @ts-expect-error
        lenisOptions: { wheelMultiplier: 0.4 },
      });
    })();
  }, []);
  return <>{children}</>;
}
