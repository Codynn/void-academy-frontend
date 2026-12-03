"use client";
import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export default function Progress({
  className,
  barClassName,
  val,
  maxVal,
}: {
  className?: string;
  barClassName?: string;
  val: number;
  maxVal?: number;
}) {
  if (maxVal) val = val > maxVal ? maxVal : val;
  const progressRef = useRef<HTMLDivElement>(null);
  // const outerValRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (progressRef.current) progressRef.current.style.width = `${val}%`;
    // if (outerValRef.current) {
    //   outerValRef.current.style.marginLeft = `${
    //     progressRef?.current?.clientWidth || 1000 / 2
    //   }`;
    // }
  }, [val]);
  return (
    <div className="flex gap-4 items-center mt-2">
      {/* Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, ducimus? */}
      <div
        className={cn(
          "flex-grow h-4 rounded-3xl relative bg-[#D9d9d9] overflow-hidden dark:bg-[#333333]",
          className,
        )}
      >
        <div
          ref={progressRef}
          className={`w-0 transition-all duration-500 z-10 relative bg-gradient-to-r  from-black via-black/70 to-black/10 dark:from-[#f5f5f5] dark:via-[#f5f5f5]/70 dark:to-[#f5f5f5]/10 rounded-3xl h-full overflow-hidden`}
        ></div>
      </div>
      <span className="text-black/75 font-medium z-10 text-sm w-fit dark:text-[rgba(255,255,255,0.8)]  ">
        {val}% Done!
      </span>
    </div>
  );
}
