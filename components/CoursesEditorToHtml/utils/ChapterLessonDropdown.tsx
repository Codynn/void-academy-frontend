"use client";

import { authHeaders } from "@/lib/auth";
import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import BASE_API_URL from "@/services/axiosInstance";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Lesson {
  id: string;
  lessonTitle: string;
  chapters: Chapter[];
}

interface Chapter {
  chapterId: string;
  chapterTitle: string;
}

interface ChapterLessonDropdownProps {
  courseId: string;
  lessonId: string;
  chapterId: string;
}

export default function ChapterLessonDropdown({
  courseId,
  lessonId,
  chapterId,
}: ChapterLessonDropdownProps) {
  const router = useRouter();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLessonId, setSelectedLessonId] = useState(lessonId);
  const [currentLessonTitle, setCurrentLessonTitle] = useState("");
  const [currentChapterTitle, setCurrentChapterTitle] = useState("");

  // Fetch lessons and chapters data
  useEffect(() => {
    const fetchLessonsAndChapters = async () => {
      try {
        const response = await fetch(
          `${BASE_API_URL}/course/${courseId}/lesson`,
          {
            method: "GET",
            headers: {
              ...authHeaders(),
            },
          },
        );

        const data = await response.json();
        const lessonsData = Array.isArray(data) ? data : data.data || [];
        setLessons(lessonsData);

        // Find current lesson and chapter titles
        for (const lesson of lessonsData) {
          if (lesson.id === lessonId) {
            setCurrentLessonTitle(lesson.lessonTitle);
            setSelectedLessonId(lesson.id);
            const chapter = lesson.chapters?.find(
              (ch: Chapter) => ch.chapterId === chapterId,
            );
            if (chapter) {
              setCurrentChapterTitle(chapter.chapterTitle);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching lessons and chapters:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLessonsAndChapters();
  }, [courseId, lessonId, chapterId]);

  const handleLessonSelect = (newLessonId: string) => {
    setSelectedLessonId(newLessonId);

    // When lesson changes, navigate to first chapter of that lesson
    const selectedLesson = lessons.find((l) => l.id === newLessonId);
    if (selectedLesson?.chapters && selectedLesson.chapters.length > 0) {
      const firstChapter = selectedLesson.chapters[0];
      router.push(
        `/courses/chapter/${courseId}/${newLessonId}/${firstChapter.chapterId}?nav=hide`,
      );
    }
  };

  const handleChapterSelect = (newChapterId: string) => {
    router.push(
      `/courses/chapter/${courseId}/${selectedLessonId}/${newChapterId}?nav=hide`,
    );
  };

  if (isLoading) {
    return (
      <div className="flex gap-2">
        <div className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-[#262626] text-gray-700 dark:text-[rgba(255,255,255,0.7)] animate-pulse h-10 w-32" />
        <div className="px-3 py-1.5 rounded-full bg-gray-100 dark:bg-[#262626] text-gray-700 dark:text-[rgba(255,255,255,0.7)] animate-pulse h-10 w-40" />
      </div>
    );
  }

  const currentLessonChapters =
    lessons.find((l) => l.id === selectedLessonId)?.chapters || [];

  return (
    <div className="flex items-center gap-2">
      {/* Chapter Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-white dark:bg-[#1f1f1f] border border-gray-300 dark:border-[#454545] text-black dark:text-[#f5f5f5] hover:border-gray-400 transition-colors text-[14px] font-medium whitespace-nowrap dark:hover:border-[#454545]">
            <span className="font-semibold text-md">CH - </span>
            <span className="text-black dark:text-[#f5f5f5] max-w-[180px] truncate">
              {currentChapterTitle}
            </span>
            <ChevronDown size={14} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64 max-h-96 overflow-y-auto">
          {currentLessonChapters.length > 0 ? (
            currentLessonChapters.map((chapter, index) => (
              <button
                key={chapter.chapterId}
                onClick={() => handleChapterSelect(chapter.chapterId)}
                className={cn(
                  "w-full text-left px-4 py-2.5 text-sm hover:bg-gray-100 dark:hover:bg-white/5 transition-colors flex items-center gap-2",
                  chapterId === chapter.chapterId
                    ? "bg-black dark:bg-[#454545] text-white hover:bg-black dark:hover:bg-[#454545]"
                    : "",
                )}
              >
                <span className="font-semibold text-xs min-w-8">
                  CH{index + 1}
                </span>
                <span className="truncate">{chapter.chapterTitle}</span>
              </button>
            ))
          ) : (
            <div className="px-4 py-2.5 text-md text-gray-500 dark:text-[rgba(255,255,255,0.6)]">
              No chapters available
            </div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Lesson Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-white dark:bg-[#1f1f1f] border border-gray-300 dark:border-[#454545] text-gray-700 dark:text-[rgba(255,255,255,0.7)] hover:border-gray-400 transition-colors text-[14px] font-medium whitespace-nowrap dark:hover:border-[#454545]">
            <span className="font-semibold">LS - </span>
            <span className="text-black dark:text-[#f5f5f5] max-w-[120px] truncate">
              {currentLessonTitle}
            </span>
            <ChevronDown size={14} />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-64 max-h-96 overflow-y-auto">
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              onClick={() => handleLessonSelect(lesson.id)}
              className={cn(
                "w-full text-left px-4 py-2.5 text-sm hover:bg-gray-100 dark:hover:bg-white/5 transition-colors flex items-center gap-2",
                selectedLessonId === lesson.id
                  ? "bg-black dark:bg-[#454545] text-white hover:bg-black dark:hover:bg-[#454545]"
                  : "",
              )}
            >
              <span className="font-semibold text-xs min-w-8">
                LS{index + 1}
              </span>
              <div className="flex flex-col flex-1">
                <span className="truncate font-medium">
                  {lesson.lessonTitle}
                </span>
                <span className="text-xs opacity-70">
                  {lesson.chapters?.length || 0} chapters
                </span>
              </div>
            </button>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
