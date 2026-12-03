import React from "react";
import { Skeleton } from "../ui/skeleton";

const ContentLoader = () => {
  return (
    <div className="mx-auto max-w-[1280px] space-y-8  w-full px-4 md:px-8 py-8 ">
      <Skeleton className="w-full h-[670px] rounded-lg " />
      <Skeleton className="w-full h-[400px] rounded-lg " />
    </div>
  );
};

export default ContentLoader;
