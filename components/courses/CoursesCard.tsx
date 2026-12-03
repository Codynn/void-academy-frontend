"use client";

import Link from "next/link";
import { poppins } from "@/lib/fonts";

const difficultyLabel = (d?: string) => {
  if (!d) return "";
  const map: Record<string, string> = {
    easy: "Beginner",
    beginner: "Beginner",
    medium: "Intermediate",
    intermediate: "Intermediate",
    hard: "Advanced",
    advanced: "Advanced",
  };
  return map[d.toLowerCase()] || (d.charAt(0).toUpperCase() + d.slice(1));
};

export interface CourseCardProps {
  course: any;
  href?: string;
  enrolled?: boolean;
  progress?: number;
  completed?: boolean;
  className?: string;
}

const CourseCard = ({
  course,
  href,
  enrolled,
  progress,
  completed,
  className = "",
}: CourseCardProps) => {
  const name = course?.courseName || course?.title || course?.name || "";
  const cat =
    course?.courseCategory?.[0]?.name ||
    (typeof course?.subject?.name === "string" ? course.subject.name : "") ||
    "";
  const level = difficultyLabel(course?.difficulty);
  const description =
    typeof course?.courseDescription === "string"
      ? course.courseDescription
      : typeof course?.description === "string"
        ? course.description
        : "";
  const duration =
    course?.duration ||
    (course?.lessonCount ? `${course.lessonCount} lessons` : "");
  const reward = Number(course?.rewardCoins ?? 0);
  const price = Number(course?.price ?? 0);
  const pct = Math.max(
    0,
    Math.min(100, Math.round(Number(progress ?? course?.progress ?? 0))),
  );
  const isCompleted = completed ?? pct >= 100;
  const isEnrolled = enrolled ?? !!course?.enrolled;
  const link = href || `/courses/${course?.slug || course?._id || course?.id}`;

  const body = (
    <div
      className={`bg-white dark:bg-[#1f1f1f] flex flex-col rounded-2xl w-full h-full overflow-hidden drop-shadow-[0px_0px_3px_rgba(0,0,0,0.25)] dark:drop-shadow-[0px_0px_3px_rgba(255,255,255,0.25)] ${poppins.className}`}
    >
      <div className="relative h-44 w-full bg-[#1c1c1c] shrink-0">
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
      <div className="flex flex-col flex-1 justify-between gap-3 p-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-black/45 dark:text-white/60 truncate">
              {cat}
            </p>
            {level && (
              <p className="text-xs text-black/45 dark:text-white/60 shrink-0">
                {level}
              </p>
            )}
          </div>
          <div>
            <p className="font-semibold text-sm leading-tight text-black dark:text-[#f5f5f5] line-clamp-1">
              {name}
            </p>
            <p className="text-xs text-[#646464] dark:text-white/60 mt-1 line-clamp-2 leading-5">
              {description}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 mt-1">
          {isEnrolled ? (
            <div className="flex flex-col gap-1 w-1/2">
              <p className="text-xs text-black dark:text-white/80">
                {pct}% completed
              </p>
              <div className="h-1.5 w-full rounded-full bg-[#e5e5e5] dark:bg-[#333]">
                <div
                  className="h-full rounded-full bg-[#0f0f0f] dark:bg-[#f0f0f0]"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-xs text-[#646464] dark:text-[#f5f5f5]">
              {duration && <span>{duration}</span>}
              {reward > 0 && (
                <span className="text-[#f8971c] font-medium">+{reward}</span>
              )}
            </div>
          )}
          {isCompleted ? (
            <div className="border border-black dark:border-[#f0f0f0] rounded-xl px-3 py-1.5 text-xs font-medium text-black dark:text-[#f0f0f0]">
              Completed
            </div>
          ) : isEnrolled ? (
            <div className="bg-black dark:bg-[#454545] rounded-xl px-3 py-1.5 text-xs font-medium text-white shrink-0">
              Continue
            </div>
          ) : (
            <div className="bg-black dark:bg-[#454545] rounded-xl px-3 py-1.5 text-xs font-medium text-white shrink-0">
              {price > 0 ? price : "Free"}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Link
      href={link}
      className={`block w-full h-full cursor-pointer transition-transform duration-200 hover:-translate-y-1 ${className}`}
    >
      {body}
    </Link>
  );
};

export default CourseCard;
