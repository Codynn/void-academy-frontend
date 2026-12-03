import Link from "next/link";
import { normal_poppins, poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import CourseCard from "./CoursesCard";

// Server-rendered so the links are in the HTML (crawlable) and the page isn't a dead end.
const SimilarCourses = ({
  courses,
}: {
  courses: any[];
}) => {
  if (!courses?.length) return null;

  return (
    <section
      aria-labelledby="similar-courses"
      className="max-w-[1280px] w-full px-4 sm:px-8 mx-auto pb-8 sm:pb-14"
    >
      <div className="flex items-end justify-between mb-3">
        <h2
          id="similar-courses"
          className={cn(normal_poppins.className, "text-[1.5rem] font-bold")}
        >
          Similar Courses
        </h2>
        <Link
          href="/courses"
          className={cn(
            poppins.className,
            "font-light flex items-center gap-2 text-[14px] underline",
          )}
        >
          <span>All courses</span>
        </Link>
      </div>

      {/* Two cards on phones, so it stays a short, skippable section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses.map((course: any, i: number) => (
          <div
            key={course._id || course.id}
            className={cn("justify-center", i >= 2 ? "hidden md:flex" : "flex")}
          >
            <CourseCard
              course={course}
              enrolled={course.enrolled}
              progress={course.progress}
              completed={course.isCompleted}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SimilarCourses;
