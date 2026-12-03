"use client";

// Shared challenge-bundle card (used by codynn-challenges and codynn-next).
// Only submodule-relative imports and plain <img>, so it builds in any app
// regardless of its path aliases or next/image remote host config.
import { IoSaveSharp } from "react-icons/io5";
import {
  normal_poppins,
  semi_poppins,
  sf_pro_display,
  sf_pro_light,
  thin_poppins,
} from "../lib/fonts";
import { useSaveBundle } from "../services/api/challengeApi";
import { useQueryClient } from "@tanstack/react-query";
import { useUserContext } from "../contexts/UserDataProvider";
import toast from "react-hot-toast";
import clsx from "clsx";
import { cn } from "../lib/utils";
import coin from "../navbars/assets/codynn_coin.png";

const coinSrc = (coin as any)?.src ?? (coin as any);

const complexityColor: Record<string, string> = {
  Beginner: "#33CC7A",
  Intermediate: "#E2E540",
  Advanced: "#FF7070",
};

const getComplexity = (i: number): string => {
  if (i <= 3) {
    return "Beginner";
  } else if (i <= 5) {
    return "Intermediate";
  } else {
    return "Advanced";
  }
};

const Bundles = ({
  index,
  challenge,
  saved,
}: {
  index: number;
  challenge: any;
  saved: boolean;
}) => {
  const queryClient = useQueryClient();

  const { userData } = useUserContext();

  const { mutate: saveBundle, isPending } = useSaveBundle();
  const handleSaveBundle = () => {
    if (!userData) {
      toast.error("Please login to save bundles");
      return;
    }
    saveBundle(challenge._id, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["savedBundles"] });
      },
    });
  };

  const difficultyLevel = getComplexity(challenge?.complexity);

  return (
    <div className="group flex flex-col h-full w-full rounded-xl cursor-pointer transition-all duration-300 bg-white border border-gray-100 shadow-[0px_0px_6px_0px_rgba(0,0,0,0.25)] dark:bg-[#1f1f1f] dark:border-[#454545]">
      {/* Thumbnail (same header treatment as course cards) */}
      <div
        className={clsx(
          "relative h-[180px] w-full overflow-hidden rounded-t-xl",
          difficultyLevel === "Advanced"
            ? "bg-[#E0E0FF] dark:bg-[#333333]"
            : difficultyLevel === "Intermediate"
              ? "bg-[#FFF4E0] dark:bg-[#1f1f1f]"
              : "bg-[#E8E8E8] dark:bg-[#333333]",
        )}
      >
        {challenge?.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt={challenge?.name || ""}
            className="absolute inset-0 size-full object-cover"
            loading="lazy"
            src={challenge.thumbnail}
          />
        )}
      </div>

      {/* Content */}
      <div className={`p-5 px-4 flex flex-col flex-1 gap-2 ${normal_poppins.className}`}>
        {/* Category and Difficulty row */}
        <div className="flex items-center justify-between">
          <div
            className={clsx(
              "flex items-center gap-2 text-xs text-gray-500 dark:text-[rgba(255,255,255,0.6)]",
              sf_pro_light.className,
            )}
          >
            <svg
              className="w-4 h-4 text-[#366FEC]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeWidth="2"
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              />
            </svg>
            <span>
              {challenge?.category?.[0]?.category || "Basic Questions"}
            </span>
          </div>
          <div
            className={clsx(
              "flex items-center gap-1.5 text-xs text-gray-500 capitalize dark:text-[rgba(255,255,255,0.6)]",
              sf_pro_light.className,
            )}
          >
            <span
              className="size-[6px] rounded-full"
              style={{ backgroundColor: complexityColor[difficultyLevel] }}
            />
            <span>{difficultyLevel}</span>
          </div>
        </div>

        {/* Title */}
        <h3
          className={`text-xl leading-tight mt-1 line-clamp-1 ${normal_poppins.className}`}
        >
          {challenge?.name}
        </h3>

        {/* Description */}
        <p
          className={cn(
            "text-xs text-[#646464] line-clamp-2 leading-relaxed dark:text-[rgba(255,255,255,0.8)]",
            thin_poppins.className,
          )}
        >
          {challenge?.description ||
            "In this module, you will learn how to program, using the programming language Python. You will then apply what you have learn to solve problems."}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-50 dark:border-[#454545]">
          <div className="flex items-center gap-3">
            {/* Time */}
            <div className="flex items-center gap-1.5 text-gray-600 dark:text-[rgba(255,255,255,0.8)]">
              <svg
                className="size-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <path strokeWidth="2" d="M12 6v6l4 2" />
              </svg>
              <span
                className={cn(
                  "text-[11px] align-middle",
                  sf_pro_display.className,
                )}
              >
                {challenge?.days ? `${challenge.days} days` : "10 days"}
              </span>
            </div>
            {/* Reward coins */}
            <div className="flex items-center gap-1 leading-none text-[11px]">
              <span className="text-[#F8971C] font-medium">
                +{challenge?.rewardedCoins ?? 0}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coinSrc} alt="coins" width={12} height={12} />
            </div>
          </div>

          {/* Price button */}
          {Number(challenge?.coinPrice) === 0 ? (
            <button className="bg-black text-white text-md font-medium px-6 py-1.5 rounded-xl">
              Free
            </button>
          ) : (
            <button className="bg-black text-[#F8971C] text-[13px] font-medium px-4 py-1.5 rounded-lg flex items-center gap-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coinSrc} alt="coins" width={14} height={14} />
              <span>{challenge?.coinPrice}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bundles;
