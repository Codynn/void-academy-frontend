import React from "react";
import CircularProgress from "../utils/CircularProgress";
import { ChevronDown } from "lucide-react";
import ChapterCard from "./ChapterCard";

const LessonAccordian = ({
  courseData,
  lesson,
  index,
  defaultOpen = index === 0,
}: {
  courseData: any;
  lesson: any;
  index: number;
  defaultOpen?: boolean;
}) => {
  const lessonProgressData = courseData?.data?.lessonProgress || [];
  const currentLesson = lessonProgressData?.find(
    (lessonProgress: any) => lessonProgress.lessonId === lesson.id,
  );
  const isCompleted = currentLesson?.progress === 100;

  // Native <details>: every lesson/chapter is in the SSR HTML (crawlers read closed
  // <details> content), only the lesson to resume (first by default) starts open, and it toggles with no JS.

  return (
    <details
      open={defaultOpen}
      className="group w-full border shadow-md rounded-[16px] dark:bg-[#1f1f1f] border-[#9D9D9D] dark:border-[#454545] hover:border-black dark:hover:border-[#f5f5f5] pl-3"
    >
      <summary className="w-full flex flex-row items-center justify-between gap-4 px-2 sm:px-4 p-4 group-open:pb-0 rounded-lg border-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <div className="flex items-center gap-4">
          <CircularProgress
            isCompleted={!!isCompleted}
            val={currentLesson?.progress || 0}
            lessonNumber={index + 1}
          />
          <div className="flex flex-col items-start justify-start text-start">
            <h3 className="text-sm sm:text-xl font-medium ">
              {lesson.lessonTitle}
            </h3>
            <p className="text-black/60 dark:text-[rgba(255,255,255,0.6)] text-[10px] sm:text-[12px] font-medium">
              {lesson?.chapters?.length} Chapters -{" "}
              {currentLesson?.completedChapterIds?.length || 0}/
              {lesson?.chapters?.length} Completed
            </p>
          </div>
        </div>
        <ChevronDown
          strokeWidth={1}
          className="h-8 w-8 text-black/60 dark:text-[rgba(255,255,255,0.6)] shrink-0 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="w-full pt-0 px-4 pb-5 rounded-lg">
        {lesson?.chapters?.map((chapter: any) => {
          const isChapterCompleted =
            currentLesson?.completedChapterIds?.includes(chapter.chapterId);
          return (
            <ChapterCard
              key={chapter.chapterId}
              chapter={chapter}
              isChapterCompleted={isChapterCompleted}
              isEnrolled={courseData?.enrolled}
              courseId={courseData?.data?.course?._id}
              price={courseData?.data?.course?.price}
              slug={courseData?.data?.course?.slug}
              lessonId={lesson.id}
              language={courseData?.data?.course?.language}
            />
          );
        })}
      </div>
    </details>
  );
};

export default LessonAccordian;
