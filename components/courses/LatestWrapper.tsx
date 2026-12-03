"use client";

import { normal_poppins, poppins, thin_poppins } from "@/lib/fonts";
import Link from "next/link";
import React from "react";
import { IoArrowForwardCircleOutline } from "react-icons/io5";
import CourseCard from "./CoursesCard";
import { useGetLatestCourses } from "@/services/Rquery/CourseQuery";

const LatestWrapper = () => {
  const { data: LatestData } = useGetLatestCourses("1", "4", "");

  const courses = LatestData?.data?.latestCourses?.slice(0, 4) || [];

  return (
    <section className="my-[50px] mx-auto w-full">
      <div className="flex items-end justify-between mb-3 ">
        <h2 className={`${normal_poppins.className} text-[1.5rem] font-bold`}>
          Latest Courses
        </h2>
        <Link
          href="/?view=latest"
          className={`${poppins.className} font-light  flex items-center gap-2 text-[14px] underline`}
        >
          <span>Show more</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses.map((course: any) => {
          if (process.env.NODE_ENV !== "development" && !course.approved)
            return null;

          return (
            <div key={course._id || course.id} className="flex justify-center">
              <CourseCard course={course} />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default LatestWrapper;
