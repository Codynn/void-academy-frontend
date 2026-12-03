"use client";

import { useEffect, useState } from "react";
import BASE_API_URL from "@/services/axiosInstance";
import CourseCard from "@/components/courses/CoursesCard";
import { Skeleton } from "@/components/ui/skeleton";

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BASE_API_URL}/course`)
      .then((r) => r.json())
      .then((data) => {
        const list =
          data?.allCourse ||
          data?.courses ||
          (Array.isArray(data) ? data : []);
        setCourses(list);
      })
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton
            key={i}
            className="h-64 rounded-xl bg-gray-200 dark:bg-[#333]"
          />
        ))}
      </div>
    );
  }

  if (!courses.length) {
    return (
      <p className="text-center text-gray-500 my-20">No courses found.</p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
      {courses.map((course: any) => (
        <CourseCard key={course._id || course.id} course={course} />
      ))}
    </div>
  );
}
