"use client";
import React, { useEffect, useRef } from "react";
import { cn } from "../lib/utils";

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
    <>
      {/* Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, ducimus? */}
      <div
        className={cn(
          "w-auto h-7 rounded-3xl relative bg-[#D9d9d9] overflow-hidden dark:bg-[#333333]",
          className
        )}
      >
        <div
          ref={progressRef}
          className={`w-full transition-all duration-500 z-10 relative bg-black rounded-3xl h-full over overflow-hidden`}
        ></div>
        <span className="text-white z-50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {val}% done!
        </span>
      </div>
    </>
  );
}
