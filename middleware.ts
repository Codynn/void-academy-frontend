import type { NextRequest, NextFetchEvent } from "next/server";

export default async function middleware(_request: NextRequest, _event: NextFetchEvent) {
  // No-op for now — analytics/bot reporting can be added later.
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|api|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$).*)",
  ],
};
