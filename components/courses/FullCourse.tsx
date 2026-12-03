"use client";
import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { poppins } from "@/lib/fonts";
import CourseTab from "./CourseTab";
import Completed from "./Completed";
import UnCompleted from "./UnCompleted";
import clsx from "clsx";
import ReviewTab from "./ReviewTab";

const FullCourse = ({
  courseData,
  lessonsData,
  reviews,
  children,
}: {
  courseData: any;
  lessonsData: any;
  /** Reviews loaded on the server so they're in the HTML even while the tab is closed. */
  reviews?: any[];
  /** Rendered under the lessons/certificate card (e.g. the FAQ). */
  children?: React.ReactNode;
}) => {
  const [reviewSelected, setReviewSelected] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const courseName: string = courseData?.data?.course?.courseName || "Course";

  // Left/Right arrows move between tabs (WAI-ARIA tabs pattern)
  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = !reviewSelected;
    setReviewSelected(next);
    tabRefs.current[next ? 1 : 0]?.focus();
  };

  const tabClass = (selected: boolean) =>
    clsx(
      "text-xl font-medium border-b-2 py-2 cursor-pointer rounded-none",
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black",
      selected
        ? "border-black dark:border-[#f5f5f5] text-black dark:text-[#f5f5f5]"
        : "border-transparent text-gray-500 dark:text-[rgba(255,255,255,0.6)]",
    );
  return (
    <section className={cn("flex-grow space-y-5", poppins.className)}>
      <div className="w-full flex flex-col items-start justify-start gap-5">
        <div
          role="tablist"
          aria-label="Course content and reviews"
          className="flex items-center gap-5 w-full"
          onKeyDown={onTabKeyDown}
        >
          <button
            type="button"
            role="tab"
            id="course-tab-content"
            aria-selected={!reviewSelected}
            aria-controls="course-panel-content"
            tabIndex={!reviewSelected ? 0 : -1}
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            className={tabClass(!reviewSelected)}
            onClick={() => setReviewSelected(false)}
          >
            Content
          </button>
          <button
            type="button"
            role="tab"
            id="course-tab-reviews"
            aria-selected={reviewSelected}
            aria-controls="course-panel-reviews"
            tabIndex={reviewSelected ? 0 : -1}
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            className={tabClass(reviewSelected)}
            onClick={() => setReviewSelected(true)}
          >
            Reviews{reviews?.length ? ` (${reviews.length})` : ""}
          </button>
        </div>
        {/* Both panels are server-rendered; the inactive one is just hidden */}
        <div
          role="tabpanel"
          id="course-panel-content"
          aria-labelledby="course-tab-content"
          hidden={reviewSelected}
          className="w-full"
        >
          <h2 className="sr-only">{courseName} syllabus</h2>
          <CourseTab lessonsData={lessonsData} courseData={courseData} />
        </div>
        <div
          role="tabpanel"
          id="course-panel-reviews"
          aria-labelledby="course-tab-reviews"
          hidden={!reviewSelected}
          className="w-full"
        >
          <h2 className="sr-only">{courseName} reviews</h2>
          <ReviewTab courseData={courseData} initialReviews={reviews} />
        </div>
      </div>

      {courseData?.data?.isCompleted ? (
        <Completed courseData={courseData} />
      ) : (
        <UnCompleted courseData={courseData} />
      )}

      {children}
    </section>
  );
};

export default FullCourse;
