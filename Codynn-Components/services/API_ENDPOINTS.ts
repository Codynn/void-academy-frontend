// Same NEXT_PUBLIC_PROD_BASE_URL / NEXT_PUBLIC_LOCAL_BASE_URL convention
// every app using this shared component reads from its own .env.
const BASE_API_URL =
  process.env.NODE_ENV === 'production'
    ? process.env.NEXT_PUBLIC_PROD_BASE_URL || ''
    : process.env.NEXT_PUBLIC_LOCAL_BASE_URL ||
      process.env.NEXT_PUBLIC_PROD_BASE_URL ||
      ''

// Only needed by apps mounted under a Next.js `basePath` (e.g. codynn-courses
// runs under /courses) so the Google OAuth redirectTo below points at this
// app's own callback route rather than the domain root. Empty for apps with
// no basePath.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const API_ENDPOINTS = {
  COURSE: `${BASE_API_URL}/course`,
  LOGIN: `${BASE_API_URL}/user/login`,
  SIGNUP: `${BASE_API_URL}/user/register`,
  BENOVELENTS: `${BASE_API_URL}/benovelents`,
  PROFILE: `${BASE_API_URL}/profile/user`,
  Course: {
    ProgressData: (courseId: string) =>
      `${BASE_API_URL}/course/${courseId}/enroll/user/checkWeb`,
    Enroll: (courseId: string) => `${BASE_API_URL}/course/${courseId}/enroll`,
    LessonData: (courseId: string, lessonId: string) =>
      `${BASE_API_URL}/course/${courseId}/lesson/${lessonId}`
  },
  // redirectTo-based flow: works from any origin (incl. localhost) since
  // Google only ever redirects to a fixed backend URL — the backend then
  // redirects the browser here with the JWT, and our own server-side route
  // (app/api/auth/google-callback) sets the cookie and forwards onward.
  GmailAuth: (nextPath?: string) => {
    if (typeof window === 'undefined') {
      return `${BASE_API_URL}/user/google-auth-web`
    }
    let redirectTo = `${window.location.origin}${BASE_PATH}/api/auth/google-callback`
    if (nextPath) {
      redirectTo += `?next=${encodeURIComponent(nextPath)}`
    }
    return `${BASE_API_URL}/user/google-auth-web?redirectTo=${encodeURIComponent(
      redirectTo
    )}`
  },
  // Discord login: the API runs the OAuth flow and sends the browser to
  // codynn.com/login/discord, which swaps a one-time code for the session.
  // nextPath is a same-site path (include any basePath, e.g. /labs/...).
  DiscordAuth: (nextPath?: string) =>
    `${BASE_API_URL}/discord/login${
      nextPath ? `?redirect=${encodeURIComponent(nextPath)}` : ''
    }`,
  DiscordExchange: `${BASE_API_URL}/discord/exchange`,
  GithubAuth:
    'https://github.com/login/oauth/authorize?client_id=0ba0b8cfaa9fcf7ec867&scope=user:email%20public_repo'
}
