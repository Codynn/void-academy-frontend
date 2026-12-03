"use client"
import React from 'react'
import CourseCard from './CoursesCard';
import LocomotiveScroll from '../utils/GSAP/LocomotiveScroll';

const SearchWrapper = ({ courses }: { courses: any[] }) => {
  return (
    <LocomotiveScroll>
    <div className="flex justify-center flex-wrap md:grid md:grid-cols-2 grid-cols-1 w-full md:w-max gap-9">
        {courses.map((course: any, i: number) => {
          if (!(process.env.NODE_ENV === "development") && !course.approved)
            return;

          return (
            <CourseCard
              key={i}
              course={course}
            />
          );
        })}
      </div>
      </LocomotiveScroll>
  )
}

export default SearchWrapper