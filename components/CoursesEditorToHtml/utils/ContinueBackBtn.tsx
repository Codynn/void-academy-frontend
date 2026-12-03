import { useSection } from "@/contexts/SectionProvider";
import { cn } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";
import React, { useEffect } from "react";
import useAudio from "../audio/Audios";
import toast from "react-hot-toast";

const ContinueBackBtn = ({
  currentPage,
  highestPage,
  handlePrevPage,
  handleNextPage,
  ansState,
  blockedMessage,
  onBlocked,
}: {
  currentPage: number;
  highestPage: number;
  handlePrevPage: () => void;
  handleNextPage: () => void;
  ansState?: string;
  blockedMessage?: string;
  onBlocked?: () => void;
}) => {
  const {
    currentIndex,
    totalLength,
    setCurrentIndex,
    setTotalLength,
    showContinue,
    unShowContinueIndexes,
    disableContinueIndexes,
  } = useSection();
  const { buttonAudio } = useAudio();
  const isNext = currentIndex + 1 === totalLength;
  const isBlockedByTask =
    Boolean(blockedMessage) &&
    (disableContinueIndexes.includes(currentIndex) ||
      ansState === "unselected");

  const handleContinue = () => {
    console.log("[ContinueBackBtn] handleContinue clicked", {
      isNext,
      isBlockedByTask,
      currentIndex,
      totalLength,
    });
    if (isBlockedByTask) {
      toast.error(blockedMessage as string);
      onBlocked?.();
      return;
    }
    if (isNext) {
      handleNextPage();
      return;
    }
    if (currentIndex < totalLength) {
      setCurrentIndex((prev) => prev + 1);
    }
    buttonAudio?.play();
  };

  const handleBack = () => {
    if (currentIndex === 0 || highestPage > currentPage) {
      handlePrevPage();
      return;
    }
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
    buttonAudio?.play();
  };

  // Add event listener for keyboard arrow keys
  //   useEffect(() => {
  //     const handleKeyDown = (event: KeyboardEvent) => {
  //       event.preventDefault();
  //         if (event.key === "ArrowLeft") {
  //           if(isNext && !showContinue) return;
  //             handleBack();
  //         } else if (event.key === "ArrowRight") {
  //           if(isNext && !showContinue) return;
  //             handleContinue();
  //         }
  //     };

  //     // Add the event listener on component mount
  //     window.addEventListener("keydown", handleKeyDown);

  //     // Clean up the event listener on component unmount
  //     return () => {
  //         window.removeEventListener("keydown", handleKeyDown);
  //     };
  // }, [currentIndex, totalLength]);

  if ((isNext && !showContinue) || unShowContinueIndexes.includes(currentIndex))
    return null;

  return (
    <div className="flex  gap-3 fixed bottom-0 mb-4 z-40  ">
      <button
        onClick={handleBack}
        className={` h-10 w-fit px-2 border  flex items-center justify-center border-black dark:border-[#f5f5f5] rounded-2xl `}
      >
        <ChevronLeft />
      </button>

      <button
        onClick={handleContinue}
        className={cn(
          `${
            isBlockedByTask && "text-[#7d7d7d] opacity-80 cursor-default"
          } flex items-center sm:text-base gap-2 transition-all bg-black dark:bg-[#454545] px-7  justify-center py-7  min-w-[120px] p-0 rounded-xl text-white duration-800 `,
          //   {
          //     hidden: currentPage < highestPage && !isNext,
          //   }
        )}
      >
        {isNext ? (ansState === "selected" ? "Check" : "Next") : "Continue"}
      </button>
    </div>
  );
};

export default ContinueBackBtn;
