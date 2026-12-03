"use client";
import React, { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import RatingInput from "../buttons/RatingInput";
import ReviewInput from "@/app/courses/[courseId]/ReviewInput";
import { API_ENDPOINTS } from "@/services/API_ENDPOINTS";
import { cn } from "@/lib/utils";
import { poppins } from "@/lib/fonts";
import { Skeleton } from "../ui/skeleton";

const ReviewTab = ({
  courseData,
  initialReviews,
}: {
  courseData: any;
  /** Reviews already loaded on the server; skips the client fetch. */
  initialReviews?: any[];
}) => {
  const [reviews, setReviews] = useState<any[]>(initialReviews ?? []);
  const [loading, setLoading] = useState(initialReviews === undefined);

  const courseId = courseData?.data?.course?._id;

  useEffect(() => {
    if (initialReviews !== undefined) return;
    if (!courseId) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchReviews = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          API_ENDPOINTS.REVIEWS.REVIEW_OF_ITEM(courseId),
          {
            signal: controller.signal,
          },
        );
        const json = await res.json();
        if (json.success) {
          setReviews(json.data);
        }
      } catch (error: any) {
        if (error.name !== "AbortError") {
          console.error("error fetching reviews: ", error);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchReviews();
    return () => controller.abort();
  }, [courseId, initialReviews]);
  return (
    <>
      {courseData?.enrolled && (
        <ReviewInput courseData={courseData} reviews={reviews} />
      )}
      {loading ? (
        <div className="flex flex-col gap-3 w-full mt-10">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="my-2 h-[50px] bg-[#dedede] dark:bg-[#333333]" />
          ))}
        </div>
      ) : reviews?.length > 0 ? (
        <div
          className={cn(
            "columns-1 md:columns-1 gap-3 w-full mt-10",
            poppins.className,
          )}
        >
          {reviews.map((review: any) => (
            <article
              key={review._id}
              className="flex flex-col items-start justify-start w-full gap-3 border-[0.6px] border-[#9D9D9D] dark:border-[#454545] rounded-2xl px-4 py-4 break-inside-avoid mb-3"
            >
              <RatingInput
                maxRating={5}
                value={review.reviewStar}
                starSize={14}
                gap={4}
                showHover={false}
              />
              <blockquote className="text-sm sm:text-base text-black/80 leading-relaxed dark:text-[#f5f5f5]">
                {review.reviewComment}
              </blockquote>
              <footer className="flex items-center gap-1.5">
                {review?.profile?.profile_picture ? (
                  <div
                    className={`w-6 h-6 min-w-6 max-w-6 bg-no-repeat bg-center bg-cover rounded-full`}
                    style={{
                      backgroundImage: `url(${review?.profile?.profile_picture})`,
                    }}
                  />
                ) : (
                  <span className="text-[24px] text-[#4e4e4e] dark:text-[rgba(255,255,255,0.8)]">
                    <FaUserCircle />
                  </span>
                )}
                <span className="text-[11px] sm:text-[13px] text-black/50 dark:text-[rgba(255,255,255,0.6)] font-medium">
                  {review?.profile?.first_name && review?.profile?.last_name
                    ? `${review?.profile?.first_name} ${review?.profile?.last_name}`
                    : (review?.profile?.username ?? "Anonymous")}
                </span>
              </footer>
            </article>
          ))}
        </div>
      ) : (
        <div>No reviews yet</div>
      )}
    </>
  );
};

export default ReviewTab;
