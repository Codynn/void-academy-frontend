import React from "react";
import { Skeleton } from "../ui/skeleton";

const VideoSidebarLoader = () => {
  return (
    <div className="flex flex-col flex-1 gap-2  mt-8">
      <Skeleton className="w-full h-16 rounded-lg "></Skeleton>
      <Skeleton className="w-full h-10 rounded-lg "></Skeleton>
      <Skeleton className="w-full h-14 rounded-lg "></Skeleton>
      <Skeleton className="w-full h-14 rounded-lg "></Skeleton>
      <Skeleton className="w-full h-14 rounded-lg "></Skeleton>
    </div>
  );
};

export default VideoSidebarLoader;
