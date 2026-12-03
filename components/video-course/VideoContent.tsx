"use client";

import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import React from "react";
import EpisodeVideo from "./EpisodeVideo";
import EpisodeDescription from "./EpisodeDescription";
import EpisodeSummary from "./EpisodeSummary";
import { useGetEpisodeById } from "@/services/Rquery/VideoCourseQuery";
import ContentLoader from "./ContentLoader";

const videoCourseData = {
  episodeNumber: 1,
  title: "Objects",
  publishedDate: "Oct 31st, 2024",
  duration: "10m 00s",
  topic: "Laravel",
};

const VideoContent = ({
  videoId,
  episodeId,
}: {
  videoId: string;
  episodeId: string;
}) => {
  const { data: episodeData, isLoading } = useGetEpisodeById(episodeId);

  if (isLoading) return <ContentLoader />;

  return (
    <main
      className={cn(
        "mx-auto max-w-[1280px]  w-full px-4 md:px-8 py-8 ",
        poppins.className
      )}
    >
      <EpisodeVideo episodeData={episodeData?.data} />
      <EpisodeDescription episodeData={episodeData?.data} />
      <EpisodeSummary episodeSummary={episodeData?.data?.summary}/>
    </main>
  );
};

export default VideoContent;
