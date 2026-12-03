"use client";
// import { FaMagnifyingGlass } from "react-icons/fa6";

// import { useState } from "react";
// import { FaRegFileAlt } from "react-icons/fa";
// export function MythBuster({
//   data,
//   setAnswerData,
// }: {
//   data: any;
//   setAnswerData: any;
// }) {
//   const [expand, setExpand] = useState<boolean>(false);
//   return (
//     <>
//       <div
//         tabIndex={1}
//         className={`${
//           expand ? "h-full" : "h-80"
//         } text-white max-w-[650px] mx-auto w-full bg-[#8ac926] flex flex-col items-center  justify-center py-5 px-10 rounded-[8px] mb-5 gap-5 transition-all duration-1000`}
//         onClick={() => setExpand((prev) => !prev)}
//       >
//         <span className="text-[10rem]">
//           <FaMagnifyingGlass />
//         </span>
//         <h6
//           className={`text-[3rem] font-semibold text-xl transition-all duration-1000`}
//         >
//           {data?.cueType}
//         </h6>
//         <p
//           className={`${
//             expand ? "opacity-100 h-full" : "opacity-0 h-0 overflow-hidden"
//           }  transition-all duration-1000 text-justify`}
//         >
//           {data.cueInfo}
//         </p>
//       </div>
//     </>
//   );
// }

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { normal_poppins, semi_poppins } from "@/lib/fonts";

import baloon from "../../cues-assets/baloon.png";

import boxBottom from "../../cues-assets/box bottom.png";
import boxTop from "../../cues-assets/box top.png";
import { useSection } from "@/contexts/SectionProvider";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
export function GiftBox({ data, index }: { data: any; index: number }) {
  const { disableContinueIndexes, setDisableContinueIndexes } = useSection();
  const [isClicked, setIsClicked] = useState(false);

  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));


  const boxTopRef = useRef(null);
  const boxBottomRef = useRef(null);
  const baloonRef = useRef(null);
  const mythTextRef = useRef(null);
  const revealMythTextRef = useRef(null);
  const lidTextRef = useRef(null);

  const animateBaloon = () => {
    if (
      !baloonRef.current ||
      !mythTextRef.current ||
      !boxTopRef.current ||
      !boxBottomRef.current ||
      !revealMythTextRef.current
    )
      return;

    gsap
      .timeline()
      .to(baloonRef.current, {
        scale: 60,
        duration: 2,
      })
      .to(
        [mythTextRef.current, boxTopRef.current, boxBottomRef.current],
        {
          opacity: 0,
          pointerEvents: "none",
        },
        "<"
      )
      .to(
        revealMythTextRef.current,
        {
          opacity: 1,
        },
        "-=1.5"
      );
  };

  const animateBoxTop = () => {
    if (
      !boxTopRef.current ||
      !mythTextRef.current ||
      !baloonRef.current ||
      !lidTextRef.current
    )
      return;

    gsap.timeline().to(lidTextRef.current, {
      opacity: 0,
    });

    gsap
      .timeline()
      .to(boxTopRef.current, {
        rotate: 40,
        duration: 1,
      })
      .to(
        baloonRef.current,
        {
          y: -105,
          duration: 1.5,
        },
        "-=0.3"
      )
      .to(
        mythTextRef.current,
        {
          opacity: 1,
          pointerEvents: "auto",
        },
        "-=0.2"
      );
  };

  useEffect(() => {
    if (isClicked) {
      setDisableContinueIndexes((prev) =>
        prev.filter((item) => item !== index)
      );
      if (currentPage === highestPage) {
        animateBoxTop();
      }
    }
  }, [isClicked, index, setDisableContinueIndexes, currentPage, highestPage]);

  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);

  useEffect(() => {
    if (currentPage < highestPage) {
      setIsClicked(true);
      animateBaloon();
    }
  }, [currentPage, highestPage]);

  return (
    <>
      {/* <h1>alskdjflsajdfk</h1> */}
      <div
        className={`flex justify-center items-center flex-col h-[50vh] ${semi_poppins.className}`}
      >
        <p ref={lidTextRef} className={cn("font-semibold", isClicked && "opacity-0")}>
          Click on box lid to free the baloon
        </p>
        <div className="w-[566px] h-[350px] flex flex-col items-center  pt-[10px] relative  overflow-hidden">
          <div className="flex justify-center ">
            <Image
              style={{ transformOrigin: "bottom center" }}
              onClick={() => {
                setIsClicked(true);
              }}
              className="absolute cursor-pointer left-[250px]  top-[30px]"
              src={boxTop}
              ref={boxTopRef}
              alt=""
            />
            <Image
              ref={boxBottomRef}
              className="absolute bottom-[40px]"
              src={boxBottom}
              alt=""
            />
            <Image
              ref={baloonRef}
              className={`z-[-1] absolute top-[120px]`}
              src={baloon}
              alt=""
            />
            <div
              ref={mythTextRef}
              onClick={animateBaloon}
              className={`${normal_poppins.className} pointer-events-none cursor-pointer opacity-0 text-[13px] absolute top-[60px] text-center w-[100px]`}
            >
              Click here to bust a Myth
            </div>
            <p
              className={`opacity-0 mx-auto max-w-[400px] absolute top-16 text-center ${normal_poppins.className}`}
              ref={revealMythTextRef}
            >
              {data?.cueInfo}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
