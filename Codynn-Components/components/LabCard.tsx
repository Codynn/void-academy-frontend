"use client";

/**
 * Shared Codynn Labs card (Figma 3690:70712). Purely presentational: the app
 * passes everything in (no imports from any parent repo).
 *
 * Designed at 458.5px wide; sizes are container-query units of the card's own
 * width (px / 458.5 * 100 cqw), so it keeps the Figma proportions at any size.
 * container-type is set inline so it works on Tailwind v3 and v4 apps.
 */

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import heartIcon from "./assets/lab-card/heart.svg";
import viewIcon from "./assets/lab-card/view.svg";

const srcOf = (a: any): string => (typeof a === "string" ? a : a?.src);
const u = (n: number) => `${((n / 458.5) * 100).toFixed(3)}cqw`;

export const formatCount = (num: number = 0): string => {
  if (num < 1000) return String(num);
  const units = ["K", "M", "B", "T"];
  let i = -1;
  while (num >= 1000 && i < units.length - 1) {
    num /= 1000;
    i++;
  }
  return (num % 1 === 0 ? num.toFixed(0) : parseFloat(num.toFixed(1)).toString()) + units[i];
};

export interface LabCardProps {
  /** Card link (the lab page). */
  href: string;
  title?: string;
  /** URL loaded in the preview iframe (sandbox runner URL or a blob: URL). */
  previewUrl?: string;
  /** Virtual size the preview is laid out at before being scaled to the card. */
  previewWidth?: number;
  previewHeight?: number;
  /** Sandbox flags for the preview iframe (never add allow-same-origin for user code). */
  previewSandbox?: string;
  authorName?: string;
  authorAvatar?: string;
  authorHref?: string;
  likes?: number;
  views?: number;
  /** Replaces the heart + like count (e.g. an interactive like button). */
  likesSlot?: React.ReactNode;
  /** Extra controls shown over the preview on hover (save, delete, ...). */
  actionsSlot?: React.ReactNode;
  className?: string;
}

export default function LabCard({
  href,
  title,
  previewUrl,
  previewWidth = 1280,
  previewHeight = 800,
  previewSandbox = "allow-scripts",
  authorName = "User",
  authorAvatar,
  authorHref,
  likes = 0,
  views = 0,
  likesSlot,
  actionsSlot,
  className = "",
}: LabCardProps) {
  const router = useRouter();
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.36);
  const [avatarError, setAvatarError] = useState(false);

  // Fit the virtual-size preview to the card width.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / previewWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [previewWidth]);

  useEffect(() => setAvatarError(false), [authorAvatar]);

  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div className={`w-full ${className}`} style={{ containerType: "inline-size" }}>
      <Link
        href={href}
        className="group relative block bg-white border-[#9d9d9d] overflow-clip shadow-[0px_4px_16px_0px_rgba(0,0,0,0.1)] font-[Poppins,sans-serif] dark:bg-[#1f1f1f] dark:border-[#454545]"
        style={{ height: u(350), borderWidth: u(1.2), borderRadius: u(16) }}
      >
        {/* Preview (Figma: 280px tall) */}
        <div ref={boxRef} className="absolute left-0 right-0 top-0 overflow-clip bg-[#f5f5f5] dark:bg-[#1f1f1f]" style={{ height: u(280) }}>
          {previewUrl && (
            <iframe
              src={previewUrl}
              title={title ? `${title} preview` : "Lab preview"}
              sandbox={previewSandbox}
              loading="lazy"
              referrerPolicy="no-referrer"
              tabIndex={-1}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
              style={{ width: previewWidth, height: previewHeight, transform: `scale(${scale})` }}
            />
          )}
          {actionsSlot && (
            <div
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="absolute flex items-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-full shadow dark:bg-[#1f1f1f]"
              style={{ right: u(12), top: u(12), gap: u(8), padding: u(6) }}
            >
              {actionsSlot}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute flex items-center justify-between" style={{ left: u(18.8), right: u(18.8), top: u(295.8), gap: u(12) }}>
          <div className="flex items-center min-w-0" style={{ gap: u(13) }}>
            <div className="bg-[#ffc5c5] overflow-clip shrink-0 rounded-full" style={{ width: u(36), height: u(36) }}>
              {authorAvatar && !avatarError && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={authorAvatar}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarError(true)}
                  className="size-full object-cover"
                />
              )}
            </div>
            {authorHref ? (
              <span
                role="link"
                tabIndex={0}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // router.push respects the app's basePath (e.g. /labs);
                  // window.location did not and sent users to the site root.
                  router.push(authorHref);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    e.stopPropagation();
                    router.push(authorHref);
                  }
                }}
                className="font-medium text-black truncate hover:underline dark:text-[#f5f5f5]"
                style={{ fontSize: u(18), letterSpacing: u(0.18) }}
              >
                {authorName}
              </span>
            ) : (
              <span className="font-medium text-black truncate dark:text-[#f5f5f5]" style={{ fontSize: u(18), letterSpacing: u(0.18) }}>
                {authorName}
              </span>
            )}
          </div>
          <div className="flex items-center shrink-0 text-[rgba(0,0,0,0.7)] dark:text-[rgba(255,255,255,0.8)]" style={{ gap: u(16), fontSize: u(18), letterSpacing: u(0.18) }}>
            {likesSlot ? (
              <span onClick={stop}>{likesSlot}</span>
            ) : (
              <span className="flex items-center" style={{ gap: u(11) }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={srcOf(heartIcon)} alt="" width={28} height={28} style={{ width: u(28), height: u(28) }} />
                {formatCount(likes)}
              </span>
            )}
            <span className="flex items-center" style={{ gap: u(7) }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={srcOf(viewIcon)} alt="" className="dark:invert" width={28} height={28} style={{ width: u(28), height: u(28) }} />
              {formatCount(views)}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
