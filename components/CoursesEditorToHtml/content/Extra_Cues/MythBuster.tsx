"use client";

import { normal_poppins, semi_poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useSection } from "@/contexts/SectionProvider";
import { useSearchParams } from "next/navigation";

export const MythBuster = ({ data, index }: { data: any; index: number }) => {
  const [isClicked, setIsClicked] = useState(false);
  const { setDisableContinueIndexes } = useSection();
  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));

  const topleftBox = useRef(null);
  const bottomleftBox = useRef(null);
  const toprightBox = useRef(null);
  const bottomrightBox = useRef(null);
  const mythTextRef = useRef(null);

  const animateBoxes = () => {
    if (
      !topleftBox.current ||
      !bottomleftBox.current ||
      !toprightBox.current ||
      !bottomrightBox.current
    )
      return;

    gsap
      .timeline()
      .to(topleftBox.current, { x: "-100%", y: "-100%", duration: 1 })
      .to(bottomleftBox.current, { x: "-100%", y: "100%", duration: 1 }, "<")
      .to(toprightBox.current, { x: "100%", y: "-100%", duration: 1 }, "<")
      .to(bottomrightBox.current, { x: "100%", y: "100%", duration: 1 }, "<")
      .to(mythTextRef.current, { opacity: 0, duration: 0.2 }, "<");
  };

  const animateBack = () => {
    gsap
      .timeline()
      .to(mythTextRef.current, { opacity: 1, duration: 0.1 }, "<")
      .to(topleftBox.current, { x: "0%", y: "0%", duration: 0.4 })
      .to(bottomleftBox.current, { x: "0%", y: "0%", duration: 0.4 }, "<")
      .to(toprightBox.current, { x: "0%", y: "0%", duration: 0.4 }, "<")
      .to(bottomrightBox.current, { x: "0%", y: "0%", duration: 0.4 }, "<");
  };

  let myth;
  let buster;
  if (data.cueInfo) {
    [myth, buster] = data.cueInfo.split("\n");
  }
  if (!buster) {
    buster = myth;
    myth = "";
  }

  useEffect(() => {
    if (currentPage < highestPage) {
      setIsClicked(true);
    }
  }, [currentPage, highestPage]);

  useEffect(() => {
    if (isClicked) {
      animateBoxes();
      setDisableContinueIndexes((prev) =>
        prev.filter((item) => item !== index)
      );
    } else {
      animateBack();
    }
  }, [isClicked, index, setDisableContinueIndexes]);

  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);

  return (
    <div className="flex justify-center">
      <div
        className={cn(
          "max-w-[400px] bg-[#64af6a] relative px-6 py-6 rounded-md overflow-hidden min-h-[280px] min-w-[380px] text-white text-center flex flex-col gap-4",
          normal_poppins.className
        )}
      >
        <span className={cn("text-3xl ", normal_poppins.className)}>
          BUSTED
        </span>
        <p>{data.buster || buster || ""}</p>

        <div
          ref={topleftBox}
          className="bg-[#7e6251] min-w-[50%] min-h-[50%] absolute top-0 left-0 rounded-tl-md"
        />
        <div
          ref={bottomleftBox}
          className="bg-[#7e6251] min-w-[50%] min-h-[50%] absolute bottom-0 left-0 rounded-bl-md"
        />
        <div
          ref={toprightBox}
          className="bg-[#7e6251] min-w-[50%] min-h-[50%] absolute top-0 right-0 rounded-tr-md"
        />
        <div
          ref={bottomrightBox}
          className="bg-[#7e6251] min-w-[50%] min-h-[50%] absolute bottom-0 right-0 rounded-br-md"
        />

        <div
          ref={mythTextRef}
          onClick={() => setIsClicked((prev) => !prev)}
          className="min-h-full hover:cursor-pointer min-w-full flex flex-col justify-center  items-center px-6 z-50 text-white absolute top-0 left-0"
        >
          <span className="text-xl ">{data.myth || myth || ""}</span>
          <span className="absolute bottom-4 text-sm ">
            Tap to Bust the Myth
          </span>
        </div>
      </div>
    </div>
  );
};
