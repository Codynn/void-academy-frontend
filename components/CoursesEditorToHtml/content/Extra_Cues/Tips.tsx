"use client";

import React, { useEffect, useState } from "react";
import lamp from "../../cues-assets/streetlight.png";
import Image from "next/image";
import { normal_poppins } from "@/lib/fonts";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import clsx from "clsx";
import { useSection } from "@/contexts/SectionProvider";
import { useSearchParams } from "next/navigation";
import useAudio from "../../audio/Audios";

export function Tips({ data, index }: any) {

  const {buttonAudio} = useAudio();
  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));

  const { currentIndex, totalLength, setCurrentIndex,  setDisableContinueIndexes } = useSection();

  const [isLightOn, setIsLightOn] = useState(false);
  
  const toggleLight = () => {
    setIsLightOn(!isLightOn);
  };

  useEffect(() => {
    setDisableContinueIndexes((prev) => prev.filter((item) => item !== index));
  }, [isLightOn, setDisableContinueIndexes, index]);

  useEffect(() => {
    if(currentPage < highestPage){
      setIsLightOn(true);
    }
  },[currentPage,highestPage])


  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);



  const lightRayStyles: React.CSSProperties = {
    position: "absolute",
    top: "55px", // Adjust as needed
    left: "50%",
    transform: "translateX(-50%)",
    width: "1400px", // Adjust as needed
    height: "400px", // Adjust as needed
    background:
      "linear-gradient(to bottom, rgba(255, 255, 195, 0.2), rgba(255, 255, 0, 1))",
    clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
    opacity: isLightOn ? 1 : 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "opacity 0.3s ease-in-out",
    pointerEvents: "none",
    zIndex: 1,
  };

  return (
    <div className="flex justify-center flex-col items-center ">
      <div className="flex justify-center items-center flex-col min-h-fit w-fit mx-auto">
        <div className="w-[566px] h-[401px]flex flex-col items-center pt-[10px]  relative overflow-hidden">
          <div className="flex justify-center relative">
            <Image className="h-[366px]" src={lamp} alt="Lamp" />
            <div
              onClick={toggleLight}
              className={`absolute cursor-pointer top-[50px] h-[23px] w-[21px] rounded-full ${
                isLightOn ? "animate-pulse" : ""
              }`}
            ></div>
            <div style={lightRayStyles}>
              <p
                className={`${normal_poppins.className} text-center ${
                  isLightOn ? "" : "hidden"
                } z-10 w-[500px]`}
              >
                {data?.cueInfo}
              </p>
            </div>
          </div>

          <div
            className={`transition-all duration-700 absolute top-[100px] right-4 ${
              isLightOn
                ? "opacity-0 -translate-y-[5px]"
                : "opacity-100 translate-y-[0]"
            }`}
          >
            {!isLightOn && (
              <div className="flex flex-col justify-center items-center w-[259px]">
                <svg
                  className="-translate-x-8 rotate-[150deg] "
                  width="81"
                  height="87"
                  viewBox="0 0 68 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18.2798 61.5649L18.8709 60.7583L18.2798 61.5649ZM66.9662 98.1253C67.512 98.0412 67.8863 97.5305 67.8022 96.9847L66.4314 88.0897C66.3472 87.5439 65.8366 87.1696 65.2907 87.2537C64.7449 87.3378 64.3706 87.8485 64.4547 88.3943L65.6732 96.301L57.7666 97.5195C57.2207 97.6037 56.8464 98.1143 56.9306 98.6602C57.0147 99.206 57.5254 99.5803 58.0712 99.4962L66.9662 98.1253ZM17.6886 62.3714L66.2227 97.9436L67.405 96.3305L18.8709 60.7583L17.6886 62.3714ZM11.277 0.389392C-5.34156 18.8789 -2.3628 47.6751 17.6886 62.3714L18.8709 60.7583C-0.226138 46.7615 -3.06312 19.3358 12.7645 1.72635L11.277 0.389392Z"
                    fill="black"
                  />
                </svg>
                <p className="font-medium text-[18px] leading-[22px]">
                  Click on Light to reveal a tip.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      
    </div>
  );
}
