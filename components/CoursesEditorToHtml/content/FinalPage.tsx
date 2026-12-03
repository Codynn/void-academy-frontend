import React, { useContext, useEffect, useMemo, useRef } from "react";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { removeContinueBtnSpacings, useRemoveNextAndPrevBtns } from "../utils";
import { CourseContext } from "../contextProvider/EditorToHtmlProvider";
import BASE_API_URL, { Axios } from "@/services/axiosInstance";
import useAudio from "../audio/Audios";
import {
  Check,
  CheckCircle2,
  Lightbulb,
  Play,
  RotateCcw,
  Star,
} from "lucide-react";
import { DomainUrl } from "@/constants/DomainUrl";
import { API_ENDPOINTS } from "@/services/API_ENDPOINTS";
import { useChapterStats } from "@/contexts/ChapterStatsProvider";

const QUICK_PAGE_THRESHOLD = 5;

function generateInsight(
  stats: ReturnType<typeof useChapterStats>["stats"],
  totalPages: number,
): string {
  const { errors, pageDurations, totalInteractions, correctFirstTry } = stats;

  const errorTypes = Object.entries(errors).filter(([, count]) => count > 0);

  if (errorTypes.length > 0) {
    const [worstType] = errorTypes.sort((a, b) => b[1] - a[1])[0];
    switch (worstType) {
      case "MCQs":
        return "Some multiple choice questions needed extra attempts. Revisiting the reading material before each question can help you spot the right answer faster.";
      case "CodeRunner":
        return "The coding challenges took a few tries. Reading the expected output carefully and tracing through your code step by step can make a big difference.";
      case "matchTheFollowing":
        return "The matching exercises needed some rearranging. Try reading through all options first before making connections.";
      case "fillInTheBlanks":
        return "Some fill-in-the-blank answers needed correction. Pay close attention to syntax and exact terminology from the lesson.";
      case "TrueOrFalse":
        return "A few true/false questions tripped you up. Rereading the key concepts can help build stronger intuition.";
      default:
        return "Some interactive exercises needed extra attempts. Taking a moment to review the material before each challenge helps build confidence.";
    }
  }

  const quickPages = Object.entries(pageDurations).filter(
    ([, duration]) => duration < QUICK_PAGE_THRESHOLD,
  );

  if (quickPages.length >= Math.max(2, Math.floor(totalPages * 0.3))) {
    return "You moved through some pages quite quickly. Spending a little more time with the reading material can help concepts stick better for the long run.";
  }

  if (totalInteractions > 0 && correctFirstTry === totalInteractions) {
    return "Excellent work! You got everything right on the first try. Your understanding of this topic is solid.";
  }

  return "Great job completing this chapter! Keep up the momentum and continue to the next one.";
}

export function FinalPage() {
  const { finalPageAudio } = useAudio();
  const { data: lessonsData } = useQuery<any>({
    queryKey: ["LessonsAndChapData"],
    queryFn: async () => {
      const axiosRes = await Axios.get(
        API_ENDPOINTS.Course.LessonData(courseId, lessonId),
      );
      return axiosRes?.data.lesson;
    },
  });

  const searchParams = useSearchParams();
  const pageIndex: number = searchParams?.has("page")
    ? // @ts-ignore
      parseInt(searchParams?.get("page") - 1)
    : 0;

  const { setChapterData } = useContext(CourseContext);
  const {
    // @ts-ignore
    IDs: [courseId, lessonId, chapterId],
  } = useParams();

  const { data: lessonDataResponse } = useQuery({
    queryKey: ["CourseMetadata"],
    queryFn: async () => {
      const res = await Axios.get(`${BASE_API_URL}/course/${courseId}/lesson`);
      return res?.data;
    },
  });

  const finalPgRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const { stats } = useChapterStats();
  const totalPages = Number(searchParams.get("highestPage")) || pageIndex + 1;
  const streakCount = totalPages;

  const accuracy = stats.totalInteractions > 0
    ? Math.round((stats.correctFirstTry / stats.totalInteractions) * 100)
    : 100;
  const xpEarned = stats.xpEarned;
  const insight = useMemo(
    () => generateInsight(stats, totalPages),
    [stats, totalPages],
  );

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      const page = pageIndex + 1;
      const highestPage = Number(searchParams.get("highestPage"));
      router.replace(
        `${pathname}?nav=hide&page=${page - 1}&highestPage=${highestPage}`,
      );
      finalPgRef.current?.parentElement &&
        removeContinueBtnSpacings(finalPgRef.current?.parentElement);
    }
  };

  useEffect(() => {
    finalPageAudio?.play();
  }, [finalPageAudio]);

  useRemoveNextAndPrevBtns({ finalPgRef: finalPgRef });

  const handleNextChapter = () => {
    const lessonTitle = lessonsData?.data?.lessonTitle;
    const allChapters =
      lessonsData?.lessonAllChapters ??
      lessonsData?.data?.lessonAllChapters ??
      [];

    if (!Array.isArray(allChapters) || allChapters.length === 0) {
      toast.error("Chapters are still loading. Please try again.");
      return;
    }

    allChapters?.forEach(async (item: any, i: number) => {
      if (item._id !== chapterId) return;

      const nextChapter = allChapters[i + 1];

      if (nextChapter) {
        setChapterData(undefined);
        router.push(`/courses/chapter/${courseId}/${lessonId}/${nextChapter._id}`);
        toast.success(`You are on chapter: ${nextChapter?.chapterTitle}`);
      } else {
        const lessonsList = Array.isArray(lessonDataResponse)
          ? lessonDataResponse
          : (lessonDataResponse?.data ?? []);

        if (!Array.isArray(lessonsList) || lessonsList.length === 0) {
          toast.error("Lessons are still loading. Please try again.");
          return;
        }

        const currentLesson = lessonsList.find(
          (l: any) =>
            l?.chapters?.[l.chapters.length - 1]?.chapterId === chapterId,
        );

        // No progress tracking in Void Academy — go straight to next lesson

        lessonsList.forEach((lessonn: any, i: number) => {
          if (!lessonn?.chapters?.length) return;
          if (
            lessonn.chapters[lessonn.chapters.length - 1].chapterId ===
            chapterId
          ) {
            if (!lessonsList[i + 1]) {
              router.push(`/courses/${courseId}`);
              return;
            }
            router.push(
              `/courses/chapter/${courseId}/${lessonsList[i + 1].id}/${lessonsList[i + 1].chapters[0].chapterId}`,
            );
          }
        });

        toast.success(
          `You have successfully completed all chapter in ${lessonTitle}`,
        );
        setChapterData(undefined);
      }

      finalPgRef.current &&
        // @ts-ignore
        removeContinueBtnSpacings(finalPgRef.current.parentNode);
    });
  };

  return (
    <div
      ref={finalPgRef}
      className="flex w-full flex-col justify-between items-center pt-10 pb-2 text-center h-[89vh]"
    >
      <div className="flex flex-col items-center text-center px-4 w-full max-w-md">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 border-[3px] border-emerald-500 text-emerald-500">
          <Check size={34} strokeWidth={3} />
        </div>

        <h2 className="mt-4 text-xl font-poppins font-semibold text-gray-900 dark:text-[#f5f5f5]">
          Chapter Completed
        </h2>
        <p className="mt-2 max-w-md text-sm font-poppins text-gray-600 dark:text-[rgba(255,255,255,0.6)]">
          Amazing progress! You&apos;ve completed {streakCount} pages in a row.
          Keep the streak going!
        </p>

        <div className="mt-7 grid w-full grid-cols-2 gap-4">
          <div className="flex flex-col items-center gap-1 rounded-xl border border-gray-100 bg-gray-50 dark:bg-[#1f1f1f] py-3 px-2 dark:border-[#454545]">
            <p className="text-xs text-gray-500 dark:text-[rgba(255,255,255,0.6)] font-poppins">Accuracy</p>
            <div className="flex items-center gap-1 text-sm font-semibold text-emerald-600 font-poppins">
              <CheckCircle2 size={16} className="text-emerald-500" />
              {accuracy}%
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-gray-100 bg-gray-50 dark:bg-[#1f1f1f] py-3 px-2 dark:border-[#454545]">
            <p className="text-xs text-gray-500 dark:text-[rgba(255,255,255,0.6)] font-poppins">XP Earned</p>
            <div className="flex items-center gap-1 text-sm font-semibold text-purple-600 font-poppins">
              <Star size={16} className="text-purple-500" />
              {xpEarned}
            </div>
          </div>
        </div>

        <div className="mt-6 w-full rounded-xl border border-gray-200 dark:border-[#454545] bg-white dark:bg-[#1f1f1f] p-4 text-left shadow-sm">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-[#f5f5f5] font-poppins">
            <Lightbulb size={18} className="text-amber-500" />
            Insights
          </div>
          <p className="mt-2 text-sm text-gray-600 dark:text-[rgba(255,255,255,0.6)] font-poppins">
            {insight}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-end items-center w-full gap-3">
        <button
          type="button"
          onClick={handlePrevPage}
          className="flex items-center gap-2 rounded-lg border border-gray-300 dark:border-[#454545] px-4 py-2.5 text-sm font-medium text-gray-800 dark:text-[#f5f5f5] transition hover:bg-gray-50 dark:hover:bg-white/5 font-poppins"
        >
          <RotateCcw size={16} />
          Redo
        </button>
        <button
          type="button"
          onClick={handleNextChapter}
          className="flex items-center gap-2 rounded-lg bg-black dark:bg-[#454545] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black/90 font-poppins"
        >
          <Play size={16} />
          Next Chapter
        </button>
      </div>
    </div>
  );
}
