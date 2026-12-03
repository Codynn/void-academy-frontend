import Link from "next/link";
import {
  poppins,
  sf_pro_display,
  sf_pro_light,
  sf_pro_medium,
} from "@/lib/fonts";
import clsx from "clsx";
import Image from "next/image";
import {
  Clock,
  Layers,
  Code2,
  Database,
  Terminal,
  Cpu,
  Image as ImageIcon,
  BookOpen,
  Play,
} from "lucide-react";
import coin from "@/public/dashboard/codynn_coin.png";
import { extractYouTubeVideoId } from "../video-course/EpisodeVideo";

interface VideoCardProps {
  title: string;
  category?: { _id: string; name: string }[];
  description?: string;
  language?: string;
  slug: string;
  price?: number;
  duration?: string;
  rewardCoins?: number;
  videoUrl: string;
  thumbnail?: string;
}

const getCardIcon = (language?: string) => {
  const lang = language?.toLowerCase() || "";

  if (lang.includes("python"))
    return <Code2 size={64} className="text-blue-600 opacity-90" />;
  if (lang.includes("lua"))
    return (
      <div className="w-16 h-16 bg-[#000080] rounded-full flex items-center justify-center text-white font-bold text-xl border-4 border-white/20 border-dashed tracking-widest dark:border-[#454545]">
        Lua
      </div>
    );
  if (lang.includes("rust"))
    return <Cpu size={64} className="text-orange-600/90" />;
  if (lang.includes("qbasic"))
    return <Terminal size={64} className="text-blue-800/80" />;
  if (lang.includes("r"))
    return <span className="text-6xl font-bold text-blue-900/50">R</span>;
  if (lang.includes("c") || lang.includes("c++"))
    return <span className="text-6xl font-bold text-blue-700">C</span>;
  if (lang.includes("java"))
    return <BookOpen size={64} className="text-red-500/80" />;

  return <Play size={64} className="text-gray-400 opacity-50" />;
};

const VideoCard = ({
  title,
  category,
  description,
  language,
  slug,
  price = 0,
  duration,
  rewardCoins = 0,
  videoUrl,
}: VideoCardProps) => {
  const categoryName = category?.[0]?.name || "Video Course";

  const videoId = extractYouTubeVideoId(videoUrl);
  const thumbnail = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  const desc =
    description || "Watch and learn from this comprehensive video tutorial.";

  const displayDuration = duration || "Self-paced";

  return (
    <Link
      href={`/video/${slug}?thumbnail=${encodeURIComponent(thumbnail)}`}
      className={`group flex flex-col bg-white dark:bg-[#1f1f1f] rounded-xl  transition-all duration-300 overflow-visible h-[400px] w-full ${poppins.className} relative`}
    >
      <div className="relative h-[200px] w-full flex items-center justify-center overflow-hidden transition-colors rounded-t-xl bg-gray-100 dark:bg-[#262626]">
        <img
          src={thumbnail}
          alt={title}
          className="object-cover h-full w-full"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
          <Play size={48} className="text-white" fill="currentColor" />
        </div>
      </div>

      <div className="p-5 px-7 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-[rgba(255,255,255,0.6)] font-light">
              <Layers
                size={16}
                className={clsx("text-[#366FEC]", sf_pro_light.className)}
              />
              <span>{categoryName}</span>
            </div>
          </div>

          <h3
            className={clsx(
              "text-xl text-black dark:text-[#f5f5f5] mb-1.5 line-clamp-1 leading-tight",
              sf_pro_medium.className,
            )}
          >
            {title}
          </h3>

          <p className="text-xs text-gray-500 dark:text-[rgba(255,255,255,0.6)] line-clamp-2 leading-normal">
            {desc}
          </p>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-gray-50 dark:border-[#454545]">
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-[rgba(255,255,255,0.6)] font-light overflow-hidden">
            <div className="flex items-center gap-1 min-w-0">
              <Clock size={14} className="shrink-0" />
              <span
                className={clsx(
                  "truncate max-w-[85px]",
                  sf_pro_display.className,
                )}
                title={displayDuration}
              >
                {displayDuration}
              </span>
            </div>

            {rewardCoins > 0 && (
              <span className="text-[#F59E0B] font-medium flex items-center gap-0.5 shrink-0">
                +{rewardCoins}
                <div className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full ml-0.5"></div>
              </span>
            )}
          </div>

          <div
            className={clsx(
              "rounded-xl px-5 py-1.5 font-poppins flex items-center gap-1.5 shadow-sm",
              "bg-black dark:bg-[#454545] text-white hover:bg-gray-800 dark:hover:bg-[#525252] transition-colors",
            )}
          >
            {price > 0 ? (
              <>
                {coin && <Image src={coin} alt="c" width={16} height={16} />}
                <span>{price}</span>
              </>
            ) : (
              "Enroll"
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
