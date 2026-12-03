import BASE_API_URL from "@/services/axiosInstance";
import {
  getCourse,
  getLessonData,
} from "@/services/server/courses/coursesActions";
import CourseDetails from "@/components/courses/CourseDetails";
import FullCourse from "@/components/courses/FullCourse";
import CourseFaqs from "@/components/courses/CourseFaqs";
import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { courseId: string };
}): Promise<Metadata> {
  const data = await getCourse(params.courseId);
  const course = data?.foundCourse;

  if (!course) {
    return {
      title: "Course not found",
      robots: { index: false, follow: false },
    };
  }

  const title = course.seoTitle || course.courseName || "Course";
  const description =
    course.seoDescription ||
    course.courseDescription ||
    course.tagLine ||
    `Learn ${course.courseName || "to code"} on Void Academy.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      ...(course.thumbnail && {
        images: [{ url: course.thumbnail, alt: title }],
      }),
    },
  };
}

export default async function Page({
  params,
}: {
  params: { courseId: string };
}) {
  const data = await getCourse(params.courseId);
  const course = data?.foundCourse;

  if (!course) notFound();

  if (course.slug && course.slug !== decodeURIComponent(params.courseId)) {
    permanentRedirect(`/courses/${course.slug}`);
  }

  const lessonsData = await getLessonData(course._id || course.id);

  const courseData = {
    enrolled: false,
    data: { course, progress: 0 },
  };

  return (
    <main className="flex md-1:flex-col gap-[160px] max-w-[1280px] w-full px-4 sm:px-8 mx-auto py-8 sm:py-14">
      <CourseDetails courseData={courseData} />
      <FullCourse
        courseData={courseData}
        lessonsData={Array.isArray(lessonsData) ? lessonsData : []}
        reviews={[]}
      >
        <CourseFaqs faqs={course.courseFaqs} embedded />
      </FullCourse>
    </main>
  );
}
