"use client";
import React, { useEffect, useRef } from "react";
import "./styles.css";
import { cn } from "@/lib/utils";
import { FaCheckCircle } from "react-icons/fa";
import { Check } from "lucide-react";

export default function CircularProgress({
  val,
  isCompleted,
  lessonNumber,
}: {
  val: number;
  isCompleted: boolean;
  lessonNumber?: number;
}) {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.background = `conic-gradient(${isCompleted ? "var(--ring-done)" : "var(--ring-fill)"} 0% ${val}%, var(--ring-track) ${val}% 100%)`;
    }
  }, [val, isCompleted]);

  return (
    <div
      ref={progressRef}
      className={cn(
        "w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] min-w-[31px] sm:min-w-[50px] transition-all duration-600 rounded-full [--ring-fill:black] [--ring-done:white] [--ring-track:#d9d9d9] dark:[--ring-fill:#f5f5f5] dark:[--ring-done:#141414] dark:[--ring-track:#333333] border-[1px] border-gray-300 dark:border-[#454545] ", // Reduced size for thinness
        isCompleted && "border-black dark:border-[#f5f5f5] border-[3.5px]",
      )}
    >
      {isCompleted ? (
        <div
          className={cn(
            "w-[calc(100%)] h-[calc(100%)] rounded-full bg-black dark:bg-[#f5f5f5] z-10 flex items-center justify-center",
          )}
        >
          <Check size={26} className="text-white dark:text-[#141414]" />
        </div>
      ) : (
        <div
          className={cn(
            "w-[calc(100%-6px)] h-[calc(100%-6px)] m-[3px] rounded-full bg-[#FAF9F6] dark:bg-[#1f1f1f] z-10 flex items-center justify-center",
          )}
        >
          <span className=" text-lg">
            {String(lessonNumber || 0).padStart(2, "0")}
          </span>
        </div>
      )}
    </div>
  );
}
