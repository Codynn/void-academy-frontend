"use client";
// import { useState } from "react";
// import { RxQuestionMarkCircled } from "react-icons/rx";

// export function DidYouKnow({ data }: { data: any }) {
//   return (
//     <>
//       <div className="flex rounded-[8px]  max-w-[650px] text-black dark:text-[#f5f5f5] text-opacity-80 mx-auto w-full flex-col justify-center h-96">
//         <div
//           tabIndex={0}
//           className="overflow-hidden group h-96 w-full rounded-[8px] [perspective:1000px]"
//         >
//           <div className="relative h-full w-full shadow-xl rounded-xl  transition-all duration-500 [transform-style:preserve-3d] group-focus:[transform:rotateY(180deg)]">
//             <div className="absolute inset-0 rounded-[8px] flex flex-col gap-5 items-center justify-center text-3xl bg-[#ffca3a] ">
//               <span className="text-[10rem] ">
//                 <RxQuestionMarkCircled />
//               </span>
//               <p className="text-4xl">Did You Know?</p>
//             </div>
//             <div className="absolute flex items-center font-medium text-xl  inset-0 h-full w-full bg-[#ffca3a] rounded-xl px-12 text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
//               {data.cueInfo}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";

import Image from "next/image";
import questionMarkFrame from "../../cues-assets/question-mark-frame.svg";
import insideFrame from "../../cues-assets/qm-inside-frame.png";

import gsap from "gsap";

import { useRef } from "react";
import { normal_poppins } from "@/lib/fonts";
import { useSection } from "@/contexts/SectionProvider";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
export function DidYouKnow({ data, index }: { data: any; index: number }) {
  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));

  const [isClicked, setIsClicked] = useState(false);
  const { disableContinueIndexes, setDisableContinueIndexes } = useSection();

  const questionMarkRef = useRef(null);
  const bgFrameRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);

  const animateQuestionMark = () => {
    const tl = gsap.timeline();

    if (isClicked) {
      // Animate to expanded state
      tl.to(questionMarkRef.current, {
        scale: 35,
        transformOrigin: "50% 12%",
        duration: 1,
      })
        .to(
          bgFrameRef.current,
          {
            scale: 1,
          },
          "-=0.65"
        )
        .to(
          textRef.current,
          {
            scale: 1,
          },
          "-=0.7"
        );
    } else {
      // Animate back to original state
      tl.to(textRef.current, {
        scale: 0,
        duration: 0.3,
      })
        .to(
          bgFrameRef.current,
          {
            scale: 0,
          },
          "-=0.2"
        )
        .to(questionMarkRef.current, {
          scale: 1,
          transformOrigin: "50% 12%",
          duration: 0.5,
        });
    }
  };

  useEffect(() => {
    if (isClicked) {
      setDisableContinueIndexes((prev) =>
        prev.filter((item) => item !== index)
      );
    } else {
      setDisableContinueIndexes((prev) => [...prev, index]);
    }
    animateQuestionMark();
  }, [isClicked, index, setDisableContinueIndexes]);

  useEffect(() => {
    if (currentPage < highestPage) {
      setIsClicked(true);
    }
  }, [currentPage, highestPage]);

  return (
    <div
      onClick={() => {
        if (isClicked) setIsClicked(false);
      }}
      className={cn(
        "w-full relative min-h-[75%] pb-10  overflow-hidden grid place-items-center",
        isClicked && "cursor-pointer"
      )}
    >
      <div className=" overflow-hidden relative grid place-items-center">
        <div
          onClick={() => setIsClicked(true)}
          className="absolute cursor-pointer right-[180px] z-[2] left-[45%] top-[40px] w-16 h-24"
        />
        <Image ref={questionMarkRef} src={questionMarkFrame} alt="?" />
        <Image
          ref={bgFrameRef}
          src={insideFrame}
          alt="frame"
          className="absolute pointer-events-none scale-0 inset-0"
        />
      </div>
      <div
        ref={textRef}
        className={`flex flex-col items-center justify-center z-[4] scale-0 ${normal_poppins.className} absolute gap-y-8 w-[500px] mx-auto`}
      >
        <p className={`text-4xl`}>Did you know ?</p>
        <p className="text-center text-[15px]">{data?.cueInfo}</p>
      </div>
    </div>
  );
}
