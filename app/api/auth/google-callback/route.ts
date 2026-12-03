import { NextRequest, NextResponse } from "next/server";

// This app is mounted under basePath "/courses" (next.config.mjs), so
// destinations built here need the prefix too.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Destination for the backend's redirectTo-based Google OAuth flow
// (GET /user/google-auth-web on codynn-api). Google itself only ever
// redirects to a single, fixed backend URL — this route is where the
// backend redirects *after* login succeeds/fails, carrying the result as
// query params. Since this route runs on the frontend's own server (not in
// the browser), it can set the "token" cookie itself and redirect onward
// with a clean URL — the raw token never ends up rendered on a page,
// logged by an analytics script, or lingering in browser history.
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const token = searchParams.get("token");
  const error = searchParams.get("error");
  const next = searchParams.get("next") || `${BASE_PATH}/`;

  const destination = new URL(next, request.url);

  if (error || !token) {
    // No dedicated /login page in this app — LoginPopup is a modal, not a
    // route — so failures just go home with an error flag instead of 404ing.
    const homeUrl = new URL(`${BASE_PATH}/`, request.url);
    homeUrl.searchParams.set(
      "authError",
      error || "Google authentication failed",
    );
    return NextResponse.redirect(homeUrl);
  }

  const response = NextResponse.redirect(destination);

  // Matches CookieHelper.setCookie's existing "token" cookie (15 days, all
  // paths) so every other page/hook that already reads it keeps working.
  response.cookies.set("token", token, {
    path: "/",
    maxAge: 15 * 24 * 60 * 60,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  return response;
}
