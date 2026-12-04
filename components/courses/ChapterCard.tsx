"use client";

import { DomainUrl } from "@/constants/DomainUrl";
import { cn } from "@/lib/utils";

import { FaCheckCircle } from "react-icons/fa";
import { HiOutlinePlayCircle } from "react-icons/hi2";

const ChapterCard = ({
  chapter,
  isChapterCompleted,
  courseId,
  lessonId,
}: {
  chapter: any;
  isChapterCompleted: boolean;
  isEnrolled?: boolean;
  courseId: string;
  lessonId: string;
  price?: number;
  slug?: string;
  language?: string;
}) => {
  return (
    <div
      onClick={() =>
        (window.location.href = `${DomainUrl}/courses/chapter/${courseId}/${lessonId}/${chapter?.chapterId}?nav=hide`)
      }
      className="flex flex-row items-end gap-8 pl-[14px] sm:pl-[19px]  relative min-h-12 hover:cursor-pointer"
    >
      <div className="flex flex-col items-center min-h-full ">
        <span
          className={cn(
            "w-0.5  min-h-9 absolute top-0 h-full flex-grow bg-black dark:bg-[#454545] dark:bg-[#f5f5f5]",
            !isChapterCompleted && "bg-[#E6E5E3] dark:bg-[#333333]",
          )}
        ></span>
        <span
          className={cn(
            "w-3 h-3 bg-black dark:bg-[#454545] dark:bg-[#f5f5f5] rounded-full",
            !isChapterCompleted && "bg-[#E6E5E3] dark:bg-[#333333]",
          )}
        ></span>
      </div>
      <div className="flex items-end justify-between w-full">
        <h4 className="text-[13px] sm:text-lg leading-3 sm:leading-5 pt-3 sm:pt-9 text-black/60 dark:text-[rgba(255,255,255,0.6)] dark:text-[rgba(255,255,255,0.95)]">
          {chapter.chapterTitle}
        </h4>
        <span className=" text-[12px] pt-6 font-medium">
          {isChapterCompleted ? (
            <FaCheckCircle size={24} stroke="black" />
          ) : (
            <HiOutlinePlayCircle className="text-black/60 dark:text-[rgba(255,255,255,0.6)]" size={28} />
          )}
        </span>
      </div>
    </div>
  );
};

export default ChapterCard;
