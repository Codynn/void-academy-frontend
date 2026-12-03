"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import CourseCard from "./CoursesCard";
import { useQuery } from "@tanstack/react-query";
import { Axios } from "@/services/axiosInstance";
import { API_ENDPOINTS } from "@/services/API_ENDPOINTS";
import { normal_poppins } from "@/lib/fonts";
import { Loader2 } from "lucide-react";
import { useUserContext } from "@/contexts/UserDataProvider";
import LoginPopup from "@/components/auth/LoginPopup";
import { CourseCardSkeletonGrid as SkeletonGrid } from "./skeletons/CourseCardSkeleton";

const PAGE_SIZE = 6;
// Guests can auto-scroll up to this many pages, then must log in for more.
const GUEST_MAX_PAGES = 2;

const CoursesWrapper = ({ searchParams }: { searchParams: any }) => {
  const { userData } = useUserContext();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const { data: courseData, isLoading } = useQuery({
    queryKey: ["courses", searchParams],
    queryFn: async () => {
      if (searchParams.price) {
        if (searchParams.price === "free") {
          searchParams.maxPrice = 0;
          delete searchParams.minPrice;
        } else if (searchParams.price === "premium") {
          searchParams.minPrice = 1;
          delete searchParams.maxPrice;
        }
        delete searchParams.price;
      }

      const queryString = new URLSearchParams(searchParams).toString();
      const response = await Axios.get(
        `${API_ENDPOINTS.COURSE}?${queryString}`,
      );
      return response.data;
    },
  });

  const isDev = process.env.NODE_ENV === "development";
  const courses: any[] = (courseData?.allCourse || []).filter(
    (c: any) => isDev || c?.approved,
  );

  // Reset the reveal window whenever the search/filters change.
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [courseData]);

  const visibleCourses = courses.slice(0, visibleCount);
  const hasMore = visibleCount < courses.length;
  const guestLimitReached =
    !userData && visibleCount >= GUEST_MAX_PAGES * PAGE_SIZE;
  const canAutoLoad = hasMore && (!!userData || !guestLimitReached);

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, courses.length));
  }, [courses.length]);

  // Infinite scroll: load more when the sentinel enters the viewport.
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

  if (isLoading) {
    return (
      <div className="w-full">
        <SkeletonGrid count={6} />
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div
        className={`text-2xl text-center py-10 text-gray-500 dark:text-[rgba(255,255,255,0.6)] ${normal_poppins.className}`}
      >
        No courses found matching your criteria.
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleCourses.map((course: any, i: number) => (
          <div key={course._id || i} className="flex justify-center w-full">
            <CourseCard
              course={course}
              enrolled={course?.enrolled}
              progress={course?.progress}
              completed={course?.isCompleted}
            />
          </div>
        ))}
      </div>

      {/* Auto-load spinner / sentinel */}
      {hasMore && canAutoLoad && (
        <div
          ref={sentinelRef}
          className="flex items-center justify-center py-10 text-gray-400"
        >
          <Loader2 className="animate-spin" size={28} />
        </div>
      )}

      {/* Guest gate: reached the free scroll limit */}
      {hasMore && guestLimitReached && (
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
    </div>
  );
};

export default CoursesWrapper;
