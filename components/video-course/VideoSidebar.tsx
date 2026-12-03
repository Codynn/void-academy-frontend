"use client";

import React, { useEffect, useState } from "react";

import CodynnLogo from "@/public/assets/codynnLogo.svg";
import Image from "next/image";
import {
  ArrowLeftToLine,
  ArrowRightToLine,
  ListVideo,
  Play,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { poppins } from "@/lib/fonts";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { useParams, useRouter } from "next/navigation";
import {
  useEnrollmentCheckup,
  useGetVideoCourseById,
} from "@/services/Rquery/VideoCourseQuery";
import VideoSidebarLoader from "./VideoSidebarLoader";
import { useVideoContent } from "@/contexts/EpisodeProvider";
import Link from "next/link";

const VideoSidebar = () => {
  const { videoId, episodeId } = useParams();
  const router = useRouter();

  const { setVideoCourseData } = useVideoContent();

  const { data: videoCourseData, isLoading } = useGetVideoCourseById(
    videoId as string,
  );

  const { data: enrollmentData } = useEnrollmentCheckup(videoId as string);

  const progress = enrollmentData?.data?.progress || 0;
  const [openSidebar, setOpenSidebar] = useState<boolean>(true);

  const handleSidebarToggle = () => {
    setOpenSidebar((prev) => !prev);
  };

  useEffect(() => {
    setVideoCourseData(videoCourseData?.data || null);
    console.log(videoCourseData);
    console.log(
      `https://raw.githubusercontent.com/Codynn/icons/master/${videoCourseData?.data?.language
        .toLowerCase()
        .trim()
        .replace("#", "%23")}/${videoCourseData?.data?.language
        .toLowerCase()
        .trim()
        .replace("#", "%23")}-original.svg`,
    );
  }, [videoCourseData]);

  //   Rendered when the sidebar is closed
  if (!openSidebar) {
    return (
      <aside className="w-fit px-1.5 h-fit  fixed top-0 left-8 border bg-white dark:bg-[#1f1f1f] border-black/25 dark:border-[#454545] flex items-center justify-between divide-x-2 divide-black/25 gap-2 dark:divide-[#454545]">
        <Link href="/">
          <Image
            src={CodynnLogo}
            alt="Codynn Logo"
            width={28}
            height={50}
            className=""
          />
        </Link>

        <button onClick={handleSidebarToggle} className="py-2 pl-2">
          <ArrowRightToLine />
        </button>
      </aside>
    );
  }

  //   Rendered when the sidebar is open
  return (
    <aside
      className={cn(
        "w-[336px] h-screen border-r sticky top-0 border-r-black/25 shadow-xl flex flex-col py-6 pl-8 pr-4 dark:border-r-[#454545]",
        poppins.className,
      )}
    >
      <header className="flex items-center justify-between">
        <Link href="/">
          <Image src={CodynnLogo} alt="Codynn Logo" width={28} height={50} />
        </Link>
        <button onClick={handleSidebarToggle} aria-label="Collapse sidebar">
          <ArrowLeftToLine />
        </button>
      </header>

      {isLoading ? (
        <VideoSidebarLoader />
      ) : (
        <div className="flex flex-col flex-1  mt-8">
          <section className="border-2 border-black/25 dark:border-[#454545] rounded-lg p-2 flex items-center gap-2">
            <Image
              src={
                `https://raw.githubusercontent.com/Codynn/icons/master/${videoCourseData?.data?.language
                  .toLowerCase()
                  .trim()
                  .replace("#", "%23")}/${videoCourseData?.data?.language
                  .toLowerCase()
                  .trim()
                  .replace("#", "%23")}-original.svg` || CodynnLogo
              }
              alt={videoCourseData?.data?.language || "Course Thumbnail"}
              width={36}
              height={36}
            />
            <div>
              <h2 className="text-sm font-medium">
                {videoCourseData?.data?.courseName}
              </h2>
              <span className="text-xs text-gray-500 dark:text-[rgba(255,255,255,0.6)]">
                {progress}% Completed
              </span>
            </div>
          </section>

          {/* Accordion Section takes remaining space */}
          <div className="flex-1 mt-2 flex flex-col ">
            <Accordion
              defaultValue="episodes"
              type="single"
              collapsible
              className=" flex flex-col"
            >
              <AccordionItem
                value="episodes"
                className="border-b-0 flex flex-col flex-1"
              >
                <AccordionTrigger className="font-medium border-2 border-black/25 dark:border-[#454545] rounded-lg p-2.5 py-1.5 flex items-center justify-between gap-2 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
                  <span className="flex items-center gap-2 font-normal">
                    <ListVideo size={20} />
                    Episodes ({videoCourseData?.data?.episodes?.length})
                  </span>
                </AccordionTrigger>

                {/* This is the scrollable section */}
                <AccordionContent className="flex-1  p-0">
                  <ul className="mt-2 space-y-2  overflow-y-auto h-[calc(100vh-225px)] hide-scrollbar">
                    {videoCourseData?.data?.episodes?.map(
                      (episode: any, index: number) => (
                        <li
                          onClick={() => {
                            // setEpisodeData(episode);
                            router.push(
                              `/video/${videoCourseData?.data?.slug}/${episode.slug}`,
                            );
                          }}
                          key={episode._id}
                          className="group flex items-center justify-between gap-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 p-2 rounded"
                        >
                          <div className="flex items-center gap-3">
                            <span className="group min-w-5 min-h-5 bg-black dark:bg-[#454545] max-h-5 max-w-5 text-white flex items-center justify-center text-[10px] rounded-full">
                              {episodeId === episode.slug ? (
                                <Play
                                  fill="white"
                                  size={10}
                                  className="translate-x-[1px]"
                                />
                              ) : (
                                <p className="hidden group-hover:block">
                                  {index + 1}
                                </p>
                              )}
                            </span>
                            <h3 className="text-[12px]">
                              {episode?.episodeTitle}
                            </h3>
                          </div>

                          <p className="whitespace-nowrap text-[10px] ">
                            {episode?.duration}
                          </p>
                        </li>
                      ),
                    )}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      )}
    </aside>
  );
};

export default VideoSidebar;
