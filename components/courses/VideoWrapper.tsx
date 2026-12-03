"use client";

import { normal_poppins, poppins, thin_poppins } from "@/lib/fonts";
import Link from "next/link";
import React, { useContext, useEffect } from "react";
import { IoArrowForwardCircleOutline } from "react-icons/io5";
import CourseCard from "./CoursesCard";
import { SidebarContext } from "../CoursesEditorToHtml/contextProvider/SideBarProvider";
import clsx from "clsx";
import { useGetLatestCourses } from "@/services/Rquery/CourseQuery";
import { useGetLatestVideoCourses } from "@/services/Rquery/VideoCourseQuery";
import VideoCard from "./VideoCard";

const VideoWrapper = () => {
  const { coursesSidebar } = useContext(SidebarContext);
  const { data: LatestData } = useGetLatestVideoCourses("1", "4", "");

  useEffect(() => {
    console.log("LatestData: ", LatestData);
  }, [LatestData]);

  const courses = LatestData?.data.latestCourses.slice(
    0,
    coursesSidebar ? 3 : 4,
  );
  return (
    <section className="my-[50px] mx-auto">
      <span className="flex items-center justify-between mb-3">
        <h2 className={`${normal_poppins.className} text-[1.5rem]  font-bold`}>
          Video Content
        </h2>
        <Link
          href="/?view=video"
          className={`${poppins.className} font-light  flex items-center gap-2 text-[15px] underline`}
        >
          <span>Show more</span>
        </Link>
      </span>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* <div className={clsx("grid md:grid-cols-2 grid-cols-1 w-max gap-12",!coursesSidebar && "lg:grid-cols-3 gap-4" )}> */}
        {courses?.map((course: any, i: number) => {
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
    </section>
  );
};

export default VideoWrapper;
