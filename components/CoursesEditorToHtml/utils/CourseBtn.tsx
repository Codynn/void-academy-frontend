import React from "react";

export default function CourseBtn({
  ansState,
  handleNext,
}: {
  ansState?: string;
  handleNext?: () => void;
}) {
  return (
    <button
      onClick={handleNext}
      className={`${
        ansState === "unselected" && "text-[#7d7d7d] opacity-80 cursor-default"
      } flex items-center sm:text-base gap-2 transition-all bg-black px-7  justify-center py-2  min-w-[120px] p-0 rounded-xl text-white duration-800`}
    >
      {ansState === "selected" ? "Check" : "Next"}
    </button>
  );
}
