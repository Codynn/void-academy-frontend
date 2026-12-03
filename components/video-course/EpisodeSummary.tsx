import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import React from "react";
import VideoCourseToHtml from "../VideoCourseToHtml/VideoCourseToHtml";

const EpisodeSummary = ({ episodeSummary }: { episodeSummary: any }) => {
  return (
    <article className={cn("w-[90%] mx-auto mt-14", poppins.className)}>
      <h2 className="text-3xl pb-8 border-b border-black/25 dark:border-[#454545]">
        Episode Summary
      </h2>

      <VideoCourseToHtml content={episodeSummary} />
    </article>
  );
};

export default EpisodeSummary;
