import React, { useEffect } from "react";
import LessonAccordian from "./LessonAccordian";

const CourseTab = ({
  lessonsData,
  courseData,
}: {
  lessonsData: any;
  courseData: any;
}) => {
  // Enrolled learners resume where they left off: open the first lesson that still has
  // an unfinished chapter. Everyone else (or a finished course) starts at the first lesson.
  const progress: any[] = courseData?.data?.lessonProgress || [];
  let openIndex = 0;
  if (courseData?.enrolled && progress.length) {
    const next = lessonsData?.findIndex((lesson: any) => {
      const done = progress.find((p: any) => p.lessonId === lesson.id)
        ?.completedChapterIds;
      return (lesson?.chapters || []).some(
        (ch: any) => !done?.includes(ch.chapterId),
      );
    });
    if (next > 0) openIndex = next;
  }

  return (
    <div className="w-full space-y-3">
      {lessonsData?.map((lesson: any, index: number) => (
        <LessonAccordian
          courseData={courseData}
          lesson={lesson}
          key={lesson._id || index}
          index={index}
          defaultOpen={index === openIndex}
        />
      ))}
    </div>
  );
};

export default CourseTab;
