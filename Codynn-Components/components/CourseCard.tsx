"use client";

/**
 * Shared course card (Figma "Codynn Mobile and Web App", node 3727:30745 and
 * its states 3754:44445 / 3868:29780). Used by codynn-courses, codynn-bundles
 * and the navbar/explore search, so change it here only.
 *
 * Designed at 385px wide. Every size is in container-query units of the card's
 * own width (px / 385 * 100 cqw), so it keeps the Figma proportions at any
 * rendered width.
 *
 * Footer states:
 *   - completed               -> green badge + "Completed"
 *   - enrolled (in progress)  -> "% completed" bar + "Continue Learning"
 *   - otherwise               -> "Free" / coin price / NPR price
 */

import React from "react";
import Link from "next/link";
import {
  poppins_all,
  sf_pro_display,
  sf_pro_light,
  sf_pro_medium,
} from "../lib/fonts";
import coin from "../navbars/assets/codynn_coin.png";
import stackIcon from "./assets/course-card/stack-line.svg";
import levelDot from "./assets/course-card/level-dot.svg";
import timeIcon from "./assets/course-card/time-line.svg";
import timeIconDark from "./assets/course-card/time-line-dark.svg";
import badgeCheck from "./assets/course-card/badge-check.svg";

const BUTTON_GRADIENT =
  "linear-gradient(147.8041553983201deg, rgb(15, 15, 15) 50.499%, rgb(31, 31, 31) 69.598%, rgb(60, 60, 60) 95.273%)";
const CONTINUE_GRADIENT =
  "linear-gradient(159.1005783617226deg, rgb(15, 15, 15) 50.499%, rgb(31, 31, 31) 69.598%, rgb(60, 60, 60) 95.273%)";

// Static imports resolve to a string or a { src } object depending on the app's loader.
const srcOf = (asset: any): string =>
  typeof asset === "string" ? asset : asset?.src;

const difficultyLabel = (d?: string) => {
  switch (d?.toLowerCase()) {
    case "easy":
    case "beginner":
      return "Beginner";
    case "medium":
    case "intermediate":
      return "Intermediate";
    case "hard":
    case "advanced":
      return "Advanced";
    default:
      return d ? d.charAt(0).toUpperCase() + d.slice(1) : "";
  }
};

export interface CourseCardProps {
  /** Raw course object (courseName, thumbnail, courseCategory, difficulty, price, ...) */
  course: any;
  /** Wraps the card in a link when given. */
  href?: string;
  /** Overrides course.enrolled / course.progress / course.isCompleted. */
  enrolled?: boolean;
  progress?: number;
  completed?: boolean;
  /** Overrides for non-course items rendered with the same card (e.g. bundle resources). */
  title?: string;
  category?: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

const CourseCard = ({
  course,
  href,
  enrolled,
  progress,
  completed,
  title,
  category,
  className = "",
  onClick,
}: CourseCardProps) => {
  const name = title || course?.courseName || course?.title || course?.name || "";
  const cat =
    category ||
    course?.courseCategory?.[0]?.name ||
    (typeof course?.language === "string" ? course.language : "") ||
    "Programming";
  const level = difficultyLabel(course?.difficulty);
  const description =
    (typeof course?.courseDescription === "string" && course.courseDescription) ||
    (typeof course?.description === "string" && course.description) ||
    "";
  const duration =
    course?.duration ||
    (course?.lessonCount ? `${course.lessonCount} lessons` : "");
  const reward = Number(course?.rewardCoins ?? course?.rewardedCoins ?? 0);
  const price = Number(course?.price ?? course?.coinPrice ?? 0);

  const pct = Math.max(
    0,
    Math.min(100, Math.round(Number(progress ?? course?.progress ?? 0))),
  );
  const isCompleted = completed ?? (!!course?.isCompleted || pct >= 100);
  const isEnrolled = enrolled ?? !!course?.enrolled;

  const body = (
    <div className="bg-white dark:bg-[#1f1f1f] flex flex-col gap-[6.234cqw] items-center pb-[6.234cqw] rounded-[6.234cqw] w-full h-full drop-shadow-[0px_0px_3px_rgba(0,0,0,0.25)] dark:drop-shadow-[0px_0px_3px_rgba(255,255,255,0.25)]">
      {/* Banner. Plain <img>: apps sharing this card have different next/image host configs. */}
      <div className="relative h-[61.039cqw] w-full rounded-tl-[3.896cqw] rounded-tr-[3.896cqw] overflow-hidden bg-[#1c1c1c] shrink-0">
        {course?.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.thumbnail}
            alt={name}
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        )}
      </div>

      <div className="flex flex-col flex-1 justify-between gap-[6.234cqw] items-start px-[6.234cqw] w-full">
        <div className="flex flex-col gap-[4.156cqw] items-start w-full">
          {/* Category / difficulty */}
          <div className="flex items-center justify-between w-full gap-[3.117cqw]">
            <div className="flex items-center gap-[3.117cqw] min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={srcOf(stackIcon)} alt="" width={24} height={24} className="shrink-0 size-[6.234cqw]" />
              <p
                className={`${sf_pro_light.className} opacity-45 dark:opacity-100 text-[4.156cqw] text-black dark:text-[#f5f5f5] tracking-[-0.01em] whitespace-nowrap truncate`}
              >
                {cat}
              </p>
            </div>
            {level && (
              <div className="flex items-center gap-[2.078cqw] shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={srcOf(levelDot)} alt="" width={8} height={8} className="size-[2.078cqw]" />
                <p
                  className={`${sf_pro_light.className} opacity-50 dark:opacity-100 text-[4.156cqw] text-black dark:text-[#f5f5f5] tracking-[-0.01em] whitespace-nowrap`}
                >
                  {level}
                </p>
              </div>
            )}
          </div>

          {/* Title / description */}
          <div className="flex flex-col gap-[2.078cqw] items-start w-full">
            <p
              className={`${sf_pro_medium.className} text-[7.273cqw] leading-tight text-black dark:text-[#f5f5f5] tracking-[-0.01em] w-full line-clamp-1`}
              title={name}
            >
              {name}
            </p>
            <p
              className={`${poppins_all.className} font-normal h-[10.909cqw] leading-[5.455cqw] text-[#646464] dark:text-[rgba(255,255,255,0.6)] text-[4.156cqw] tracking-[-0.01em] w-full line-clamp-2`}
            >
              {description}
            </p>
          </div>
        </div>

        {/* Footer */}
        {isCompleted ? (
          // Completed (Figma 3727:30745): one full-width outlined button.
          <div
            className="flex flex-1 w-full items-center justify-center border-black dark:border-[#f0f0f0]"
            style={{ gap: "1.558cqw", height: "11.169cqw", borderWidth: "0.519cqw", borderRadius: "3.896cqw" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={srcOf(badgeCheck)} alt="" width={20} height={20} className="size-[5.195cqw] dark:invert" />
            <p className={`${poppins_all.className} font-medium text-[5.46cqw] leading-none text-black dark:text-[#f0f0f0] whitespace-nowrap`}>
              Completed
            </p>
          </div>
        ) : (
        <div className="flex items-center justify-between w-full gap-[2.078cqw]">
          {isEnrolled ? (
            <div className="flex flex-col gap-[2.078cqw] items-start w-[33.247cqw] shrink-0">
              <p className={`${poppins_all.className} font-normal text-[3.636cqw] leading-[1.4] text-black dark:text-[#f0f0f0] whitespace-nowrap`}>
                {pct}% completed
              </p>
              <div className="relative h-[3.117cqw] w-full rounded-[100px] bg-[#e5e5e5] dark:bg-[#333333]">
                <div
                  className="absolute left-0 top-[-0.13cqw] h-[3.377cqw] rounded-[100px] bg-[#0f0f0f] dark:bg-[#f0f0f0]"
                  style={{ width: `${Math.max(pct, pct > 0 ? 9 : 0)}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-[2.203cqw] min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={srcOf(timeIcon)} alt="" width={20} height={20} className="shrink-0 size-[5.195cqw] dark:hidden" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={srcOf(timeIconDark)} alt="" width={20} height={20} className="shrink-0 size-[5.195cqw] hidden dark:block" />
              {duration && (
                <p className={`${sf_pro_display.className} text-[#646464] dark:text-[#f5f5f5] text-[3.31cqw] whitespace-nowrap truncate`}>
                  {duration}
                </p>
              )}
              {reward > 0 && (
                <div className="flex gap-[0.836cqw] items-center shrink-0">
                  <p className={`${poppins_all.className} font-medium text-[#f8971c] text-[3.42cqw] leading-none whitespace-nowrap`}>
                    +{reward}
                  </p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={srcOf(coin)} alt="coins" width={13} height={13} className="size-[3.343cqw] object-cover" />
                </div>
              )}
            </div>
          )}

          {isEnrolled ? (
            <div
              className="flex h-[11.169cqw] items-center justify-center rounded-[3.896cqw] w-[44.416cqw] shrink-0"
              style={{ backgroundImage: CONTINUE_GRADIENT }}
            >
              <p className={`${poppins_all.className} font-medium text-[4.156cqw] leading-none text-white whitespace-nowrap`}>
                Continue Learning
              </p>
            </div>
          ) : (
            <div
              className="flex gap-[1.558cqw] h-[11.245cqw] items-center justify-center rounded-[3.896cqw] min-w-[27.12cqw] px-[4.156cqw] shrink-0 dark:!bg-none dark:bg-[#454545]"
              style={{ backgroundImage: BUTTON_GRADIENT }}
            >
              {price > 0 && course?.priceType !== "rupees" && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={srcOf(coin)} alt="coins" width={18} height={18} className="size-[4.675cqw] object-cover" />
              )}
              <p className={`${poppins_all.className} font-medium text-[5.46cqw] leading-none text-white dark:text-[#f0f0f0] whitespace-nowrap`}>
                {price > 0 ? (course?.priceType === "rupees" ? `NPR ${price}` : price) : "Free"}
              </p>
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );

  const shell = `block w-full h-full cursor-pointer transition-transform duration-200 hover:-translate-y-1 ${className}`;
  const shellStyle: React.CSSProperties = { containerType: "inline-size" };

  return href ? (
    <Link href={href} onClick={onClick} className={shell} style={shellStyle}>
      {body}
    </Link>
  ) : (
    <div className={shell} style={shellStyle}>{body}</div>
  );
};

export default CourseCard;
