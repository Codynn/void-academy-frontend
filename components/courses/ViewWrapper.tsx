"use client";

import { normal_poppins } from "@/lib/fonts";
import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import CourseCard from "./CoursesCard";
import { CourseCardSkeletonGrid } from "./skeletons/CourseCardSkeleton";
import { SidebarContext } from "../CoursesEditorToHtml/contextProvider/SideBarProvider";
import { Loader2 } from "lucide-react";
import { useUserContext } from "@/contexts/UserDataProvider";
import LoginPopup from "@/components/auth/LoginPopup";
import {
  useGetLatestCourses,
  useGetTrendingCourses,
  useGetFeaturedCourses,
} from "@/services/Rquery/CourseQuery";

// Guests can auto-scroll up to this many pages, then must log in for more.
const GUEST_MAX_PAGES = 2;

const ViewWrapper = ({
  view,
  language,
}: {
  view: string;
  language: string;
}) => {
  const { userData } = useUserContext();
  const { coursesSidebar } = useContext(SidebarContext);
  const limit = coursesSidebar ? "6" : "8";

  const [page, setPage] = useState(1);
  const [accumulated, setAccumulated] = useState<any[]>([]);

  const { data: TrendingData, isLoading: TrendingLoading } =
    useGetTrendingCourses(
      page.toString(),
      limit,
      language,
      view === "trending",
    );
  const { data: LatestData, isLoading: LatestLoading } = useGetLatestCourses(
    page.toString(),
    limit,
    language,
    view === "latest",
  );
  const { data: featuredData, isLoading: featuredLoading } =
    useGetFeaturedCourses(page.toString(), limit, language, view === "featured");

  const activeData =
    view === "trending"
      ? TrendingData
      : view === "latest"
        ? LatestData
        : featuredData;
  const activeLoading =
    view === "trending"
      ? TrendingLoading
      : view === "latest"
        ? LatestLoading
        : featuredLoading;

  // Latest uses `latestCourses`; trending & featured use `trendingCourses`.
  const pageItems: any[] | undefined =
    view === "latest"
      ? activeData?.data?.latestCourses
      : activeData?.data?.trendingCourses;
  const totalPages: number = activeData?.data?.totalPages || 1;

  // Restart accumulation when the view or language changes.
  useEffect(() => {
    setPage(1);
    setAccumulated([]);
  }, [view, language]);

  // Append each newly-fetched page (deduped), or replace on page 1.
  useEffect(() => {
    if (!pageItems) return;
    setAccumulated((prev) => {
      const base = page === 1 ? [] : prev;
      const seen = new Set(base.map((c) => c._id || c.id));
      const merged = [...base];
      for (const c of pageItems) {
        const id = c._id || c.id;
        if (!seen.has(id)) {
          seen.add(id);
          merged.push(c);
        }
      }
      return merged;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeData]);

  const hasMore = page < totalPages;
  const guestLimitReached = !userData && page >= GUEST_MAX_PAGES;
  const canAutoLoad = hasMore && !activeLoading && (!!userData || !guestLimitReached);

  const loadMore = useCallback(() => {
    setPage((p) => p + 1);
  }, []);

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !canAutoLoad) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [canAutoLoad, loadMore]);

  const isDev = process.env.NODE_ENV === "development";
  const courses = accumulated.filter((c: any) => isDev || c?.approved);
  const initialLoading = activeLoading && accumulated.length === 0;

  return (
    <section className="w-full mt-6">
      <h3 className={`${normal_poppins.className} text-[#9D9D9D] dark:text-[rgba(255,255,255,0.65)] text-xl mb-4`}>
        Showing Results for
        <span className="text-black dark:text-[#f5f5f5]">
          {" "}
          {view == "trending"
            ? "Trending Courses"
            : view == "latest"
              ? "Latest Courses"
              : "Featured Courses"}
        </span>
      </h3>

      {initialLoading ? (
        <CourseCardSkeletonGrid count={parseInt(limit, 10)} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {courses.map((course: any, i: number) => (
            <CourseCard
              key={course?._id || course?.id || i}
              course={course}
              enrolled={course?.enrolled}
              progress={course?.progress}
              completed={course?.isCompleted}
            />
          ))}
        </div>
      )}

      {/* Auto-load spinner / sentinel */}
      {!initialLoading && hasMore && canAutoLoad && (
        <div
          ref={sentinelRef}
          className="flex items-center justify-center py-10 text-gray-400"
        >
          <Loader2 className="animate-spin" size={28} />
        </div>
      )}

      {/* Guest gate: reached the free scroll limit */}
      {!initialLoading && hasMore && guestLimitReached && (
        <div
          className={`flex flex-col items-center gap-3 py-10 ${normal_poppins.className}`}
        >
          <p className="text-gray-500 dark:text-[rgba(255,255,255,0.6)]">Log in to explore more courses.</p>
          <LoginPopup
            trigger={
              <button
                type="button"
                className="rounded-full bg-black dark:bg-[#454545] text-white px-6 py-2.5 text-sm hover:bg-gray-800 dark:hover:bg-[#525252] transition-colors"
              >
                Login to load more
              </button>
            }
          />
        </div>
      )}
    </section>
  );
};

export default ViewWrapper;
