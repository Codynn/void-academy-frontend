"use client";

import { normal_poppins } from "@/lib/fonts";
import React, { useContext, useEffect, useState } from "react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationEllipsis,
} from "../ui/pagination";
import { VideoCardSkeletonGrid } from "./skeletons/CourseCardSkeleton";
import { SidebarContext } from "../CoursesEditorToHtml/contextProvider/SideBarProvider";
import { useGetLatestVideoCourses } from "@/services/Rquery/VideoCourseQuery";
import VideoCard from "./VideoCard";

const VideoViewWrapper = ({ language }: { language: string }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { coursesSidebar } = useContext(SidebarContext);
  const { data: videoData, isLoading } = useGetLatestVideoCourses(
    currentPage.toString(),
    coursesSidebar ? "6" : "8",
    language,
  );

  const totalPages = Number(videoData?.data?.totalPages) || 0;

  const getPageNumbers = () => {
    const pageNumbers: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push("ellipsis");
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1);
        pageNumbers.push("ellipsis");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);
        pageNumbers.push("ellipsis");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push("ellipsis");
        pageNumbers.push(totalPages);
      }
    }

    return pageNumbers;
  };

  return (
    <section className="w-full mt-6">
      <h3
        className={`${normal_poppins.className} text-[#9D9D9D] dark:text-[rgba(255,255,255,0.65)]  text-xl mb-4`}
      >
        Showing Results for
        <span className="text-black dark:text-[#f5f5f5]"> Video Courses</span>
      </h3>
      {isLoading ? (
        <VideoCardSkeletonGrid count={coursesSidebar ? 6 : 8} />
      ) : videoData?.data?.latestCourses.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-16 px-4">
          <div className="text-4xl mb-3">🎬</div>

          <h2 className="text-xl font-semibold text-gray-800 dark:text-[#f5f5f5]">
            No video courses found
          </h2>

          <p className="text-gray-500 dark:text-[rgba(255,255,255,0.6)] mt-2 max-w-md">
            We couldn’t find any video courses matching your current filters.
            Try adjusting your filters or search terms.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {videoData?.data?.latestCourses?.map((course: any, i: number) => {
            if (!(process.env.NODE_ENV === "development") && !course.approved)
              return;

            return (
              <VideoCard
                key={course._id || course.id}
                slug={course.slug}
                description={course.description}
                title={course.courseName}
                videoUrl={course.firstEpisode?.videoUrl || ""}
              />
            );
          })}
        </div>
      )}

      <Pagination className="my-10">
        <PaginationContent className="text-[#747474] dark:text-[rgba(255,255,255,0.6)]">
          <PaginationItem>
            <PaginationLink
              size="default"
              className={`hover:bg-[#e4e4e7]  cursor-pointer w-fit px-2 rounded-xl hover:text-[#0f172a] dark:hover:bg-[#333333] dark:hover:text-[#f5f5f5]`}
              onClick={() => {
                setCurrentPage(Math.max(1, currentPage - 1));
              }}
            >
              Prev
            </PaginationLink>
          </PaginationItem>

          {getPageNumbers().map((pageNumber, index) => (
            <React.Fragment key={index}>
              {pageNumber === "ellipsis" ? (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem
                  className={`hover:bg-[#e4e4e7] rounded-xl dark:hover:bg-[#333333] ${currentPage === pageNumber ? "bg-[#e4e4e7] text-[#0f172a]" : "hover:text-[#0f172a]"}`}
                >
                  <PaginationLink
                    size="default"
                    onClick={() => {
                      setCurrentPage(pageNumber as number);
                    }}
                  >
                    {pageNumber}
                  </PaginationLink>
                </PaginationItem>
              )}
            </React.Fragment>
          ))}

          <PaginationItem>
            <PaginationLink
              size="default"
              className="hover:bg-[#e4e4e7] cursor-pointer w-fit px-2 rounded-xl hover:text-[#0f172a] dark:hover:bg-[#333333] dark:hover:text-[#f5f5f5]"
              onClick={() => {
                if (totalPages) {
                  setCurrentPage(Math.min(totalPages, currentPage + 1));
                }
              }}
            >
              Next
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </section>
  );
};

export default VideoViewWrapper;
