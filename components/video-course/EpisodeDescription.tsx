"use client";

import { IEpisodeBase, useVideoContent } from "@/contexts/EpisodeProvider";
import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { useRegisterProgressVideo } from "@/services/Rquery/VideoCourseQuery";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { register } from "module";
import { useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";

export function formatDateToCustomString(isoString: string): string {
  const date = new Date(isoString);

  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  };

  const parts = date.toLocaleDateString("en-US", options).split(" ");

  const day = parseInt(parts[1]);

  const getOrdinal = (n: number): string => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  return `${parts[0]} ${getOrdinal(day)}, ${parts[2]}`;
}

const DescriptionCard = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <div>
      <h4 className="font-normal text-sm">{title}</h4>
      <span className="text-2xl">{description}</span>
    </div>
  );
};

const EpisodeDescription = ({ episodeData }: { episodeData: IEpisodeBase }) => {
  const { videoCourseData } = useVideoContent();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: registerEpisode } = useRegisterProgressVideo();

  const previousEpisode = videoCourseData?.episodes?.find(
    (episode) => episode.episodeNumber === episodeData.episodeNumber - 1
  );
 
  const nextEpisode = videoCourseData?.episodes?.find(
    (episode) => episode.episodeNumber === episodeData.episodeNumber + 1
  );

  const handleNextEpisode = () => {
    registerEpisode(
      {
        videoCourseId: episodeData?.videoContentId,
        episodeId: episodeData._id,
      },
      {
        onSuccess: () => {
          toast.success("Episode progress registered successfully");
          queryClient.invalidateQueries({
            queryKey: ["video-course-enrollment", videoCourseData?.slug],
          });
        },
        onError: (error: any) => {
          console.error("Error registering episode progress:", error);
        },
      }
    );
    if (nextEpisode) {
      router.push(`/video/${videoCourseData?.slug}/${nextEpisode.slug}`);
    }
  };
  const handlePreviousEpisode = () => {
    if (previousEpisode) {
      router.push(`/video/${videoCourseData?.slug}/${previousEpisode.slug}`);
    }
  };

  return (
    <section
      className={cn(
        "mt-8 border border-black/25 dark:border-[#454545] rounded-xl p-3 flex items-start justify-between",
        poppins.className
      )}
    >
      <button
        onClick={handlePreviousEpisode}
        disabled={!previousEpisode}
        className={cn(
          "p-2 box-border cursor-pointer border-2 border-transparent hover:border-2 hover:border-black dark:hover:border-[#f5f5f5] rounded-lg bg-[#0000000F]",
          !previousEpisode && "opacity-50 cursor-not-allowed"
        )}
      >
        <ChevronLeft className="" size={28} />
      </button>

      <div className="py-6 space-y-4">
        <h1 className="text-4xl text-center">{episodeData?.episodeTitle}</h1>
        <div className="flex items-center justify-center mx-auto gap-8">
          <DescriptionCard
            title="Episode"
            description={`${episodeData?.episodeNumber.toString().padStart(2, "0")}`}
          />
          <DescriptionCard
            title="Published"
            description={formatDateToCustomString(episodeData?.publishedDate)}
          />
          <DescriptionCard
            title="Duration"
            description={episodeData?.duration}
          />
          <DescriptionCard
            title="Topic"
            description={videoCourseData?.language || ""}
          />
        </div>
      </div>
      <button
        onClick={handleNextEpisode}
        disabled={!nextEpisode}
        className={cn(
          "p-2 box-border border-2 border-transparent hover:border-2 hover:border-black dark:hover:border-[#f5f5f5] rounded-lg bg-[#0000000F]",
          !nextEpisode && "opacity-50 cursor-not-allowed"
        )}
      >
        <ChevronRight className="" size={28} />
      </button>
    </section>
  );
};

export default EpisodeDescription;
