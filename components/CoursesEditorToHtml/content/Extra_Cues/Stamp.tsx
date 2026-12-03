"use client";
// import { useState } from 'react'
// import { FaRegFileAlt } from 'react-icons/fa'
// export function Fact({
//   data,
//   setAnswerData
// }: {
//   data: any
//   setAnswerData: any
// }) {
//   const [disp, setDisp] = useState<boolean>(true)
//   if (disp)
//     return (
//       <>
//         <div
//           tabIndex={1}
//           className='text-white max-w-[650px] mx-auto w-full bg-[#6a4c93] flex flex-col items-center min-h-80 justify-center py-5 rounded-[8px] mb-5 gap-5'
//           onClick={() => {
//             setAnswerData({
//               cueType: data.cueType,
//               cueInfo: data.cueInfo,
//               displayFullSection: true
//             })
//             setDisp(false)
//           }}
//         >
//           <span className=' text-[10rem]'>
//             <FaRegFileAlt />
//           </span>
//           <h6 className='text-[3rem] font-semibold text-xl'>{data?.cueType}</h6>
//         </div>
//       </>
//     )
// }

import React, { useEffect } from "react";

import Image from "next/image";
import factFrame from "../../cues-assets/fact-frame.svg";
import insideFrame from "../../cues-assets/fact-inside-frame.png";

import gsap from "gsap";

import { useRef, useState } from "react";
import { normal_poppins } from "@/lib/fonts";
import { useSection } from "@/contexts/SectionProvider";
import { useSearchParams } from "next/navigation";

export function Stamp({
  data,
  setAnswerData,
  index,
}: {
  data: any;
  setAnswerData: any;
  index: number;
}) {

  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));

  const { disableContinueIndexes, setDisableContinueIndexes } = useSection();
  const [isClicked, setIsClicked] = useState(false);

  const factRef = useRef(null);
  const bgFrameRef = useRef(null);
  const textRef = useRef(null);

  const animateQuestionMark = () => {
    const tl = gsap.timeline();

    tl.to(factRef.current, {
      scale: 37,
      transformOrigin: "50% 11%",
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
        "<"
      );
  };

  useEffect(() => { 
    if (isClicked) {
      setDisableContinueIndexes((prev) =>
        prev.filter((item) => item !== index)
      );
      animateQuestionMark();
    }
  }, [isClicked, index, setDisableContinueIndexes]);

  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);

  useEffect(() => {
    if (currentPage < highestPage) {
      setIsClicked(true);
    }
  }, [currentPage, highestPage]);

  return (
    <div className="flex justify-center text-white items-center flex-col w-full h-full">
      <div className="relative overflow-hidden">
        <div className={`w-[566px] h-[401px] flex flex-col items-center `}>
          <div
            onClick={() => {
              setIsClicked(true);
              animateQuestionMark();
            }}
            className="absolute cursor-pointer right-[180px] z-[2] top-[80px] w-12 h-12"
          />
          <Image ref={factRef} src={factFrame} alt="?" />
          <Image
            ref={bgFrameRef}
            src={insideFrame}
            alt="frame"
            className="pointer-events-none scale-0"
          />
          <div
            ref={textRef}
            className={`pl-8 flex items-center z-[4] scale-0 text-white ${normal_poppins.className} absolute gap-3 top-[40%] w-[480px] mx-auto`}
          >
            <p className={`text-4xl`}>Fact:</p>
            <p>{data?.cueInfo}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
