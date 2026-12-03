"use client";

import { normal_poppins, poppins, thin_poppins } from "@/lib/fonts";
import Link from "next/link";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { IoArrowForwardCircleOutline } from "react-icons/io5";
import CourseCard from "./CoursesCard";
import { useGetTrendingCourses } from "@/services/Rquery/CourseQuery";

const TrendingWrapper = () => {
  const { data: TrendingData } = useGetTrendingCourses("1", "4", "");

  const allCourses = TrendingData?.data?.trendingCourses || [];

  return (
    <section className="mt-[14px] mb-[40px] w-full">
      <div className="flex items-end justify-between mb-3">
        <h2 className={`${normal_poppins.className} text-[1.5rem] font-bold`}>
          Trending Courses
        </h2>
        <Link
          href="/?view=trending"
          className={`${poppins.className} font-light  flex items-center gap-2 text-[14px] underline`}
        >
          <span>Show more</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {allCourses.map((course: any) => {
          if (process.env.NODE_ENV !== "development" && !course.approved)
            return null;

          return (
            <div key={course._id || course.id} className="flex justify-center">
              <CourseCard course={course} enrolled={course.enrolled} progress={course.progress} completed={course.isCompleted} />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrendingWrapper;
