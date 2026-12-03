"use client";

import { DomainUrl } from "@/constants/DomainUrl";
import { cn } from "@/lib/utils";
import codynn_coin from "@/public/dashboard/codynn_coin.png";

import { FaCheckCircle } from "react-icons/fa";
import { HiOutlinePlayCircle } from "react-icons/hi2";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { useState } from "react";
import Image from "next/image";
import { poppins } from "@/lib/fonts";
import CourseEnroll from "./CourseEnroll";

const ChapterCard = ({
  chapter,
  isChapterCompleted,
  isEnrolled,
  courseId,
  lessonId,
  price,
  slug,
  language,
}: {
  chapter: any;
  isChapterCompleted: boolean;
  isEnrolled: boolean;
  courseId: string;
  lessonId: string;
  price: number;
  slug: string;
  language: string;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        onClick={
          isEnrolled
            ? () =>
                (window.location.href = `${DomainUrl}/courses/chapter/${courseId}/${lessonId}/${chapter?.chapterId}?nav=hide`)
            : () => {
                // toast.error("Please enroll to access this chapter");
                setOpen(true);
              }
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
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-white dark:bg-[#1f1f1f] rounded-none">
          <DialogHeader>
            <DialogTitle>
              Purchase Course <br />
            </DialogTitle>
            <div className="items-center flex justify-center gap-4">
              {/* <span className="text-4xl text-[#fca827]">
                {courseData?.data?.course?.price}
              </span> */}
              <Image
                src={codynn_coin}
                width={64}
                height={64}
                alt="Codynn Coins logo"
              ></Image>
            </div>
            <DialogDescription className="text-center">
              You need to enroll to this course before you can access the
              lessons
            </DialogDescription>
            <div className="flex justify-center items-center gap-5 pt-4">
              <CourseEnroll
                courseId={courseId}
                price={price}
                slug={slug}
                setOpen={setOpen}
              />
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ChapterCard;
