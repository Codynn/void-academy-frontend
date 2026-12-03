// Shared by TrafficBeacon.tsx (client) and each app's middleware.ts (edge
// runtime) — pure regex, no Node/browser-only APIs, safe in both.
// Mirrors codynn-api/Utils/trafficSource.utils.js (kept in sync manually;
// this one only needs bot detection for middleware, but classify covers
// both since it's cheap either way).

export type TrafficClassification = {
  sourceCategory: string;
  bucket:
    | "ai-crawler"
    | "search-crawler"
    | "social-crawler"
    | "other-crawler"
    | "utm"
    | "referrer"
    | "direct";
  isBot: boolean;
  botName: string | null;
  referrerDomain: string | null;
};

export const BOT_PATTERNS: {
  name: string;
  bucket: TrafficClassification["bucket"];
  regex: RegExp;
}[] = [
  { name: "GPTBot", bucket: "ai-crawler", regex: /GPTBot/i },
  { name: "ChatGPT-User", bucket: "ai-crawler", regex: /ChatGPT-User/i },
  { name: "OAI-SearchBot", bucket: "ai-crawler", regex: /OAI-SearchBot/i },
  { name: "ClaudeBot", bucket: "ai-crawler", regex: /ClaudeBot/i },
  { name: "Claude-Web", bucket: "ai-crawler", regex: /Claude-Web/i },
  { name: "anthropic-ai", bucket: "ai-crawler", regex: /anthropic-ai/i },
  { name: "PerplexityBot", bucket: "ai-crawler", regex: /PerplexityBot/i },
  { name: "Google-Extended", bucket: "ai-crawler", regex: /Google-Extended/i },
  { name: "Bingbot", bucket: "search-crawler", regex: /bingbot/i },
  { name: "Googlebot", bucket: "search-crawler", regex: /Googlebot/i },
  { name: "DuckDuckBot", bucket: "search-crawler", regex: /DuckDuckBot/i },
  { name: "CCBot", bucket: "other-crawler", regex: /CCBot/i },
  { name: "FacebookBot", bucket: "social-crawler", regex: /facebookexternalhit|Facebot/i },
  { name: "Twitterbot", bucket: "social-crawler", regex: /Twitterbot/i },
  { name: "LinkedInBot", bucket: "social-crawler", regex: /LinkedInBot/i },
  { name: "Slackbot", bucket: "social-crawler", regex: /Slackbot/i },
  { name: "WhatsApp", bucket: "social-crawler", regex: /WhatsApp/i },
  { name: "TelegramBot", bucket: "social-crawler", regex: /TelegramBot/i },
];

const REFERRER_DOMAIN_MAP: { match: RegExp; name: string }[] = [
  { match: /(^|\.)facebook\.com$|(^|\.)fb\.com$/i, name: "Facebook" },
  { match: /(^|\.)instagram\.com$/i, name: "Instagram" },
  { match: /(^|\.)(twitter\.com|t\.co|x\.com)$/i, name: "Twitter/X" },
  { match: /(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/i, name: "LinkedIn" },
  { match: /(^|\.)reddit\.com$/i, name: "Reddit" },
  { match: /(^|\.)(chat\.openai\.com|chatgpt\.com)$/i, name: "ChatGPT" },
  { match: /(^|\.)perplexity\.ai$/i, name: "Perplexity" },
  { match: /(^|\.)bing\.com$/i, name: "Bing" },
  { match: /(^|\.)google\.[a-z.]+$/i, name: "Google" },
  { match: /(^|\.)youtube\.com$/i, name: "YouTube" },
  { match: /(^|\.)pinterest\.com$/i, name: "Pinterest" },
  { match: /(^|\.)quora\.com$/i, name: "Quora" },
];

const getHostname = (url?: string | null): string | null => {
  if (!url) return null;
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
};

export const matchBot = (userAgent?: string | null) => {
  if (!userAgent) return null;
  return BOT_PATTERNS.find((b) => b.regex.test(userAgent)) || null;
};

const matchReferrerDomain = (referrer?: string | null): string | null => {
  const hostname = getHostname(referrer);
  if (!hostname) return null;
  const found = REFERRER_DOMAIN_MAP.find((r) => r.match.test(hostname));
  return found ? found.name : null;
};

export const classifyTraffic = ({
  referrer,
  utmSource,
  userAgent,
}: {
  referrer?: string | null;
  utmSource?: string | null;
  userAgent?: string | null;
}): TrafficClassification => {
  const bot = matchBot(userAgent);
  if (bot) {
    return {
      sourceCategory: bot.name,
      bucket: bot.bucket,
      isBot: true,
      botName: bot.name,
      referrerDomain: getHostname(referrer),
    };
  }

  if (utmSource) {
    return {
      sourceCategory: utmSource,
      bucket: "utm",
      isBot: false,
      botName: null,
      referrerDomain: getHostname(referrer),
    };
  }

  const referrerDomain = getHostname(referrer);
  if (referrerDomain) {
    return {
      sourceCategory: matchReferrerDomain(referrer) || referrerDomain,
      bucket: "referrer",
      isBot: false,
      botName: null,
      referrerDomain,
    };
  }

  return {
    sourceCategory: "Direct / Unknown",
    bucket: "direct",
    isBot: false,
    botName: null,
    referrerDomain: null,
  };
};
