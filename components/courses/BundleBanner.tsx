import { poppins, semi_poppins, thin_poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import {
  ArrowRight,
  Award,
  Boxes,
  BookOpen,
  Code2,
  FileQuestion,
  Binary,
  ListChecks,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import gradient from "@/public/assets/gradient.png";
import clsx from "clsx";

type BundleVariant = "curated" | "challenge";

interface BundleBannerProps {
  title: string;
  description: string;
  link: string;
  variant?: BundleVariant;
  ctaLabel?: string;
}

const VARIANTS: Record<
  BundleVariant,
  {
    icon: React.ReactNode;
    accent: string; // gradient panel
    ring: string;
    chips: { label: string; icon: React.ReactNode }[];
    cta: string;
  }
> = {
  curated: {
    icon: <Boxes className="h-7 w-7" />,
    accent: "from-[black]/60 to-black/90",
    ring: "group-hover:ring-black/30",
    cta: "Explore Bundles",
    chips: [
      { label: "Courses", icon: <BookOpen className="h-3.5 w-3.5" /> },
      { label: "Challenges", icon: <Code2 className="h-3.5 w-3.5" /> },
      { label: "Questions", icon: <FileQuestion className="h-3.5 w-3.5" /> },
      { label: "DSA", icon: <Binary className="h-3.5 w-3.5" /> },
    ],
  },
  challenge: {
    icon: <Trophy className="h-7 w-7" />,
    accent: "from-[black]/60 to-black/90",
    ring: "group-hover:ring-black/30",
    cta: "Start Challenges",
    chips: [
      {
        label: "Solve step by step",
        icon: <ListChecks className="h-3.5 w-3.5" />,
      },
      { label: "Pass test cases", icon: <Code2 className="h-3.5 w-3.5" /> },
      { label: "Earn a certificate", icon: <Award className="h-3.5 w-3.5" /> },
    ],
  },
};

const BundleBanner = ({
  title,
  description,
  link,
  variant = "curated",
  ctaLabel,
}: BundleBannerProps) => {
  const v = VARIANTS[variant];

  return (
    <Link
      href={link}
      className={cn(
        "relative group my-8 block rounded-lg border border-black/10 dark:border-[#454545] bg-white dark:bg-[#1f1f1f] dark:bg-[linear-gradient(90deg,#2c4350_0%,#1f3d55_50%,#243e45_100%)] overflow-hidden shadow-sm hover:shadow-md transition-all ring-1 ring-transparent",
        v.ring,
        poppins.className,
      )}
    >
      <Image
        alt="gradient"
        src={gradient}
        className="object-fill absolute top-0 left-0 w-full h-full z-[1]"
      />
      <div className="relative flex flex-col sm:flex-row items-stretch w-fit mx-auto gap-28 z-[2] py-10">
        {/* Content */}
        <div className="flex  justify-end ">
          <h2
            className={clsx(
              "text-lg sm:text-2xl text-white leading-relaxed mt-1",
              semi_poppins.className,
            )}
          >
            {title.trim()}
          </h2>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-3 ">
          <div>
            <p
              className={clsx(
                "text-sm text-white mt-1 max-w-md leading-snug",
                thin_poppins.className,
              )}
            >
              {description}
            </p>
          </div>
          {/* CTA */}
          <span
            className={clsx(
              "w-fit items-center gap-2 rounded-lg border border-white text-white text-xs px-2 py-2 whitespace-nowrap transition-transform group-hover:gap-3 dark:border-[#454545]",
              thin_poppins.className,
            )}
          >
            {ctaLabel || v.cta}
            {/* <ArrowRight className="h-4 w-4" /> */}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BundleBanner;
