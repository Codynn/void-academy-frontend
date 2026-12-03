"use client";
import React, { useContext, useEffect, useMemo, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { IoCheckmark } from "react-icons/io5";

// import cross from "/assets/cross.png";
// import done from "/assets/done.png";
import up from "/assets/up.png";
import quiz from "/assets/quiz.png";
// import reading from "/assets/reading.png";
import play from "/assets/play.png";
import { Check, CheckCheck, ChevronUp, Files, Play, X } from "lucide-react";

import { API_ENDPOINTS } from "@/services/API_ENDPOINTS";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import toast from "react-hot-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Axios } from "@/services/axiosInstance";
import { Progress } from "@/components/ui/progress";

import { findIconChapterSidebar } from "@/utils/utils";
import { CourseContext } from "@/components/CoursesEditorToHtml/contextProvider/EditorToHtmlProvider";
import { removeContinueBtnSpacings } from "@/components/CoursesEditorToHtml/utils";

export const ChapterSideBar = () => {
  const { IDs } = useParams();

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const Sparams = new URLSearchParams(searchParams.toString());
  Sparams.set("page", "0");

  //@ts-ignore
  const [courseId, lessonId, chapterId] = IDs;
  const [chapterDropdown, setChapterDropdown] = useState(null);
  const [videoDropdown, setvideoDropdown] = useState(true);
  // const [lessonsData, setLessonData] = useState<any>();

  const { data: courseProgress } = useQuery({
    queryKey: ["CourseProgress"],
    queryFn: (data) => Axios.get(API_ENDPOINTS.Course.ProgressData(courseId)),
  });

  const lessonProgressData = useMemo(() => {
    return courseProgress?.data.data.lessonProgress.find(
      (progressData: any) => progressData.lessonId === lessonId,
    );
  }, [courseProgress]);

  const { data: lessonsData } = useQuery<any>({
    queryKey: ["LessonsAndChapData"],
    queryFn: async () => {
      const axiosRes = await Axios.get(
        API_ENDPOINTS.Course.LessonData(courseId, lessonId),
      );
      return axiosRes?.data.lesson;
    },
  });

  useEffect(() => {
    const defaultOpen = lessonsData?.lessonAllChapters?.findIndex(
      (item: any) => item._id === chapterId,
    );
    setChapterDropdown(defaultOpen);
  }, [lessonsData]);

  const { sideBarStatus, setSideBarStatus, chapterData } =
    useContext(CourseContext);

  function handleChapterDropdown(i: any) {
    if (chapterDropdown === i) {
      setChapterDropdown(null);
      return;
    }
    setChapterDropdown(i);
  }

  function handleVideoDropdown() {
    setvideoDropdown(!videoDropdown);
  }

  return (
    <div>
      <nav
        className={`pt-10 bg-[#F0F0F0]  h-full overflow-y-auto sticky transition-all duration-300 hide-scrollbar dark:bg-[#262626]
         ${
           sideBarStatus
             ? "w-[306px] max-w-full opacity-100"
             : " opacity-0 overflow-hidden w-0 -translate-x-full "
         }`}
      >
        <span
          onClick={() => setSideBarStatus(false)}
          className="flex cursor-pointer justify-end mr-5"
        >
          <X />
        </span>
        <div className="flex items-center h-fit pl-2 pt-4 gap-2 w-full ">
          <div className="w-[195px] h-fit">
            {/* <Progress val={100} maxVal={100} /> */}
            <Progress
              className="bg-[#dddddd] dark:bg-[#333333] "
              value={lessonProgressData?.progress || 0}
            />
          </div>
          <p className="syne text-sm">
            {lessonProgressData?.progress || 0}% done!
          </p>
        </div>
        <div className="mt-10 h-[57px]">
          <h3 className="ml-[20px] h-[35px] pb-[20px] font-semibold text-lg">
            {lessonsData?.data?.lessonTitle}
          </h3>
          {lessonsData?.lessonAllChapters?.map(
            (chapterData: any, i: number) => (
              <div key={chapterData._id} className=" mt-2 ">
                <div
                  className="flex justify-between cursor-pointer items-center px-4 pb-2"
                  onClick={() => {
                    handleChapterDropdown(i);
                  }}
                >
                  {chapterData?.chapterTitle}
                  <span
                    className={`${
                      chapterDropdown !== i ? "rotate-180" : "rotate-0"
                    } transition-all duration-400 h-fit`}
                  >
                    <ChevronUp />
                  </span>
                </div>

                <div
                  className={`bg-[#E9E9E9] transition-all duration-500 dark:bg-[#333333] ${
                    chapterDropdown !== i
                      ? "max-h-0 opacity-0 overflow-hidden"
                      : "max-h-[1000px] opacity-100 overflow-auto"
                  }`}
                >
                  {chapterData?.content?.map((page: any, index: any) => {
                    const isPageCompleted =
                      courseProgress?.data.data.chapterProgress
                        .find(
                          (chapProgItem: any) =>
                            chapProgItem.chapterId === chapterData._id,
                        )
                        ?.indexesCompleted.includes(index);
                    return (
                      <div
                        key={index}
                        className="cursor-pointer chapter h-[72px] flex px-[26px] gap-4 items-center  hover:bg-[#d8d8d8] dark:hover:bg-[#333333]"
                        onClick={() => {
                          let newPathname = pathname.toString();
                          if (chapterData._id !== chapterId) {
                            newPathname = newPathname.replaceAll(
                              chapterId,
                              chapterData._id,
                            );
                          }
                          const newParams = new URLSearchParams(
                            searchParams.toString(),
                          );
                          newParams.set("page", `${index + 1}`);
                          router.push(`${newPathname}?${newParams.toString()}`);
                          removeContinueBtnSpacings(null);
                        }}
                      >
                        <span className="text-3xl">
                          {findIconChapterSidebar(
                            page?.contentType,
                            isPageCompleted,
                          )}
                        </span>
                        <div>
                          <p>{page?.title}</p>
                          <p className="text-[14px] opacity-80">
                            {page?.contentType}
                            <span className="opacity-50 ml-2">
                              {page?.duration}
                            </span>
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ),
          )}
        </div>
      </nav>
    </div>
  );
};
