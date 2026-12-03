"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { normal_poppins } from "@/lib/fonts";

import magnifyGlass from "../../cues-assets/magnify-glass.png";
import ray1 from "../../cues-assets/ray1.svg";
import ray2 from "../../cues-assets/ray2.svg";

import { DrawSVGPlugin } from "gsap/all";
import { useSearchParams } from "next/navigation";
import { useSection } from "@/contexts/SectionProvider";
gsap.registerPlugin(DrawSVGPlugin);

export function Magnifier({ data, index }: any) {
  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));

  const [isClicked, setIsClicked] = useState(false);

  const { disableContinueIndexes, setDisableContinueIndexes } = useSection();

  const ray2Ref = useRef(null);
  const ray3Ref = useRef(null);
  const magnifyGlassRef = useRef(null);
  const textRef = useRef(null);

  const animateQuestionMark = () => {
    if (!ray2Ref.current) return;
    const tl = gsap.timeline();

    tl.to(magnifyGlassRef.current, {
      rotate: -30,
      duration: 0.6,
    })
      .to(
        ray2Ref.current,
        {
          rotate: 0,
          duration: 0.6,
        },
        "<"
      )
      .to(
        ray3Ref.current,
        {
          fill: "#9BD1D3",
          duration: 0.9,
        },
        "-=0.3"
      )
      .to(
        textRef.current,
        {
          opacity: 1,
        },
        "-=0.5"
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
    <div className="flex justify-center items-center flex-col h-[50vh]">
      <div className="h-[400px] relative overflow-hidden grid place-items-center w-[565px]">
        <Image
          src={magnifyGlass}
          className="cursor-pointer absolute top-1 z-[2]"
          onClick={() => {
            setIsClicked(true);
          }}
          ref={magnifyGlassRef}
          alt="?"
        />
        <Image src={ray1} className="absolute right-0 top-0 z-[1]" alt="" />
        <Image
          src={ray2}
          ref={ray2Ref}
          style={{ transformOrigin: "100% 50%" }}
          className="absolute rotate-[14deg] -left-4 top-8 z-[1]"
          alt=""
        />
        <svg
          className="absolute -bottom-8 left-0"
          width="564"
          height="273"
          viewBox="0 0 564 273"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            ref={ray3Ref}
            fill="#FFFFFF"
            fillOpacity="0.3"
            d="M0 0L564 85.4247V272.654H384L0 86.1543V0Z"
          />
        </svg>
        <p
          className={`${normal_poppins.className} w-[350px] mt-[90px] opacity-0 text-center mx-auto`}
          ref={textRef}
        >
          {data?.cueInfo}
        </p>
      </div>
    </div>
  );
}
