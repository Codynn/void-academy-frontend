"use client";

import CourseMenuBarDesktop from "./CourseMenuBarDesktop";
import CourseMenuBarMobile from "./CourseMenuBarMobile";

export default function CourseMenuBar() {
  return (
    <>
      <div className="hidden md:block">
        <CourseMenuBarDesktop />
      </div>
      <div className="md:hidden">
        <CourseMenuBarMobile />
      </div>
    </>
  );
}
