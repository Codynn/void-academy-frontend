import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { cn } from "@/lib/utils";
import { poppins } from "@/lib/fonts";
import { Button } from "../ui/button";
import MiniCertificateTemp from "../certificate/MiniCertificateTemp";
import Completed from "../courses/Completed";
import UnCompleted from "../courses/UnCompleted";
import ReviewTab from "../courses/ReviewTab";
import VideoCourseTab from "./VideoCourseTab";

const VideoFullCourse = ({
  courseData,
  episodeData,
}: {
  courseData: any;
  episodeData: any;
}) => {

  
  return (
    <section className={cn("flex-grow space-y-5", poppins.className)}>
      <Tabs
        defaultValue="content"
        className="w-full flex flex-col items-start justify-start gap-3"
      >
        <TabsList className="flex flex-row items-center gap-4 justify-start w-fit bg-transparent">
          <TabsTrigger
            className="text-black dark:text-[#f5f5f5] opacity-20 data-[state=active]:text-black data-[state=active]:bg-transparent data-[state=active]:border-b-2 w-fit data-[state=active]:border-black data-[state=active]:opacity-100 rounded-none m-0 p-0 text-xl font-medium focus-visible:ring-0 focus-visible:ring-offset-0"
            value="content"
          >
            Content
          </TabsTrigger>

          {/* <TabsTrigger
            className="text-black dark:text-[#f5f5f5] opacity-20 data-[state=active]:text-black data-[state=active]:bg-transparent data-[state=active]:border-b-2 w-fit data-[state=active]:border-black data-[state=active]:opacity-100 rounded-none m-0 p-0 text-xl font-medium focus-visible:ring-0 focus-visible:ring-offset-0"
            value="reviews"
          >
            Review
          </TabsTrigger> */}
        </TabsList>
        <TabsContent value="content" className="w-full">
          <VideoCourseTab episodeData={episodeData} courseData={courseData} />
        </TabsContent>
        {/* <TabsContent value="reviews" className="w-full space-y-8">
          <ReviewTab courseData={courseData} />
        </TabsContent> */}
      </Tabs>

      {/* {courseData?.data?.isCompleted ? (
        <Completed courseData={courseData} />
      ) : (
        <UnCompleted courseData={courseData} />
      )} */}
    </section>
  );
};

export default VideoFullCourse;
