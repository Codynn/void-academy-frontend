import { IEpisodeBase } from "@/contexts/EpisodeProvider";
import React from "react";

export function extractYouTubeVideoId(url: string): string | null {
  const regex =
    /(?:youtube\.com\/(?:live\/|watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url?.match(regex);
  return match ? match[1] : null;
}

export function extractYouTubeStartTime(url: string): number | null {
  const timeMatch = url?.match(/[?&]t=(\d+)/);
  return timeMatch ? parseInt(timeMatch[1], 10) : null;
}

const EpisodeVideo = ({ episodeData }: { episodeData: IEpisodeBase }) => {
  const videoId = extractYouTubeVideoId(episodeData?.videoUrl);
  const startTime = extractYouTubeStartTime(episodeData?.videoUrl);
  
  const iframeSrc = startTime
    ? `https://www.youtube.com/embed/${videoId}?start=${startTime}`
    : `https://www.youtube.com/embed/${videoId}`;

  return (
    <section
      className="relative w-full rounded-xl border-2 border-black/20 overflow-hidden dark:border-[#454545]"
      style={{ paddingTop: "56.05%" }}
    >
      <iframe
        src={iframeSrc}
        title={episodeData?.episodeTitle}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute top-0 left-0 w-full h-full"
      />
    </section>
  );
};

export default EpisodeVideo;
