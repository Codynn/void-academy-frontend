"use client";

import { useUserContext } from "@/contexts/UserDataProvider";
import React, { useState, useEffect } from "react";
import { formatDateToCustomString } from "./EpisodeDescription";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog";
import VideoCourseEnroll from "./VideoCourseEnroll";
import { Coins } from "lucide-react";
import { useEnrollmentCheckup } from "@/services/Rquery/VideoCourseQuery";
import { useRouter } from "next/navigation";
import { DomainUrl } from "@/constants/DomainUrl";
import { poppins } from "@/lib/fonts";
import Image from "next/image";
import codynn_coin from "@/public/dashboard/codynn_coin.png";
import LoginPopup from "@/components/auth/LoginPopup";

const EpisodeButtonContent = ({
  episode,
  isCompleted,
}: {
  episode: any;
  isCompleted: boolean;
}) => (
  <>
    <span
      className={cn(
        "text-xl font-medium text-black/80 rounded-full min-w-12 min-h-12 max-w-12 max-h-12 border-4 flex items-center justify-center dark:text-[#f5f5f5] ",
        isCompleted ? "border-black dark:border-[#f5f5f5]" : "border-gray-200 dark:border-[#454545]",
      )}
    >
      {episode.episodeNumber.toString().padStart(2, "0")}
    </span>
    <span>
      <h3 className="text-sm sm:text-lg font-medium">{episode.episodeTitle}</h3>

      <p className="text-black/60 dark:text-[rgba(255,255,255,0.6)] text-[10px] sm:text-[12px] font-medium">
        {episode.duration} - {formatDateToCustomString(episode.publishedDate)}
      </p>
    </span>
  </>
);

const EpisodeCard = ({
  episode,
  videoId,
  isCompleted,
  isEnrolled,
  courseId,
  coursePrice,
  courseSlug,
}: {
  episode: any;
  videoId: string;
  isCompleted: boolean;
  isEnrolled: boolean;
  courseId: string;
  coursePrice: number;
  courseSlug: string;
}) => {
  const [openDialog, setOpenDialog] = useState(false);
  const { looksLoggedIn: hasToken } = useUserContext();
  const router = useRouter();

  const handleLogin = () => {
    localStorage.setItem("redirect", `/courses/video/${courseSlug}`);
    router.push(`${DomainUrl}/login`);
  };

  if (isEnrolled) {
    return (
      <Link
        href={`/video/${videoId}/${episode.slug}`}
        className="w-full border shadow-md rounded-[16px] flex items-center  gap-4 border-[#9D9D9D] dark:border-[#454545] hover:border-black dark:hover:border-[#f5f5f5] px-4 py-1.5 transition-colors"
      >
        <EpisodeButtonContent episode={episode} isCompleted={isCompleted} />
      </Link>
    );
  }

  return (
    <>
      {!hasToken ? (
        <LoginPopup
          trigger={
            <button className="w-full border shadow-md rounded-[16px] flex items-center  gap-4 border-[#9D9D9D] dark:border-[#454545] hover:border-black dark:hover:border-[#f5f5f5] px-4 py-1.5 transition-colors cursor-pointer text-left bg-transparent">
              <EpisodeButtonContent
                episode={episode}
                isCompleted={isCompleted}
              />
            </button>
          }
        />
      ) : (
        <button
          onClick={() => setOpenDialog(true)}
          className="w-full border shadow-md rounded-[16px] flex items-center  gap-4 border-[#9D9D9D] dark:border-[#454545] hover:border-black dark:hover:border-[#f5f5f5] px-4 py-1.5 transition-colors cursor-pointer text-left bg-transparent"
        >
          <EpisodeButtonContent episode={episode} isCompleted={isCompleted} />
        </button>
      )}

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-md ">
          <DialogClose />
          <div
            className={cn(
              "flex flex-col items-center font-poppins justify-center  px-4",
              poppins.className,
            )}
          >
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
            <h2 className="text-xl font-semibold mb-4 text-center">
              Purchase Course
            </h2>
            <p className="text-gray-600 dark:text-[rgba(255,255,255,0.6)] text-center mb-6 text-sm">
              You need to enroll to this course before you can access the
              lessons
            </p>
            <div className="w-full flex gap-3 justify-center items-center flex-wrap">
              <button
                onClick={() => setOpenDialog(false)}
                className="px-8 py-2 border border-black dark:border-[#f5f5f5] rounded-[12px] text-sm font-medium hover:bg-black/5 transition-colors"
              >
                Discard
              </button>
              <VideoCourseEnroll
                courseId={courseId}
                price={coursePrice}
                slug={courseSlug}
                setOpen={setOpenDialog}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const VideoCourseTab = ({
  episodeData,
  courseData,
}: {
  episodeData: any;
  courseData: any;
}) => {
  const { data: enrollmentData } = useEnrollmentCheckup(
    courseData?.data?.videoCourse?.slug,
  );

  return (
    <section className="space-y-3">
      {episodeData?.data?.episodes?.map((episode: any) => (
        <EpisodeCard
          key={episode._id}
          episode={episode}
          videoId={episodeData?.data?.slug}
          isCompleted={
            courseData?.data?.completedEpisodes?.includes(episode._id) || false
          }
          isEnrolled={enrollmentData?.enrolled || false}
          courseId={courseData?.data?.videoCourse._id}
          coursePrice={courseData?.data?.videoCourse.price}
          courseSlug={courseData?.data?.videoCourse.slug}
        />
      ))}
    </section>
  );
};

export default VideoCourseTab;
