"use client";

import React, { useEffect, useState } from "react";
import hat from "../../cues-assets/hat.png";
import Image from "next/image";
import { normal_poppins } from "@/lib/fonts";
import { useSection } from "@/contexts/SectionProvider";
import { useSearchParams } from "next/navigation";
export function MagicHat({ data, index }: { data: any; index: number }) {
  const { setDisableContinueIndexes } = useSection();
  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(!isClicked);
  };

  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);

  useEffect(() => {
    if (currentPage < highestPage) {
      setIsClicked(true);
    }
  }, [currentPage, highestPage]);

  useEffect(() => {
    if (isClicked) {
      setDisableContinueIndexes((prev) =>
        prev.filter((item) => item !== index)
      );
    }
  }, [isClicked, index, setDisableContinueIndexes]);

  
  
  

  

  return (
    <>
      <div
        className={`w-full min-h-[80%] overflow-hidden flex flex-col items-center pt-[34px] relative`}
      >
        <div
          className={`transition-all duration-700 ${
            isClicked
              ? "opacity-0 -translate-y-[5px]"
              : "opacity-100 translate-y-[0]"
          }`}
        >
          {!isClicked && (
            <div>
              <p>Click on My Ears to know a Fact!</p>
              <svg
                className="-translate-x-6"
                width="68"
                height="100"
                viewBox="0 0 68 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18.2798 61.5649L18.8709 60.7583L18.2798 61.5649ZM66.9662 98.1253C67.512 98.0412 67.8863 97.5305 67.8022 96.9847L66.4314 88.0897C66.3472 87.5439 65.8366 87.1696 65.2907 87.2537C64.7449 87.3378 64.3706 87.8485 64.4547 88.3943L65.6732 96.301L57.7666 97.5195C57.2207 97.6037 56.8464 98.1143 56.9306 98.6602C57.0147 99.206 57.5254 99.5803 58.0712 99.4962L66.9662 98.1253ZM17.6886 62.3714L66.2227 97.9436L67.405 96.3305L18.8709 60.7583L17.6886 62.3714ZM11.277 0.389392C-5.34156 18.8789 -2.3628 47.6751 17.6886 62.3714L18.8709 60.7583C-0.226138 46.7615 -3.06312 19.3358 12.7645 1.72635L11.277 0.389392Z"
                  fill="black"
                />
              </svg>
            </div>
          )}
        </div>

        <div
          className={`flex flex-col items-center absolute top-[100px] transition-transform duration-300 ${
            isClicked ? "-translate-y-[80px]" : ""
          }`}
        >
          <div className="flex gap-1">
            <svg
              className="cursor-pointer z-[4]"
              onClick={handleClick}
              width="38"
              height="100"
              viewBox="0 0 38 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.57892 0.0492783C2.65549 0.541748 1.37321 2.6603 0.601979 6.61866C0.295345 8.1797 0.193134 9.31332 0.0816313 12.4447C-0.355089 24.5242 0.964363 36.1577 3.94707 46.4252C5.21077 50.7738 6.40014 53.9981 8.6302 59.1552C11.0926 64.8418 12.8023 69.3855 16.8071 80.8982C19.5761 88.8707 19.6783 89.1866 21.4902 95.9047C22.0198 97.8931 22.4937 99.6214 22.5402 99.7329C22.6145 99.9281 22.6703 99.9095 24.891 99.0453C29.4813 97.2706 30.5034 96.9268 32.9843 96.3414C34.3967 96.0069 35.2608 95.6073 35.902 94.9755C36.4595 94.4273 36.7382 93.8976 36.9241 93.0149C37.1192 92.1043 37.1006 91.6954 36.7382 88.0251C36.5617 86.2318 36.0228 80.4429 35.5303 75.1837C34.1737 60.5582 33.2538 51.6566 32.5569 46.1743C31.1166 34.9869 27.5114 25.1189 21.8433 16.8769C18.9071 12.6119 15.1717 8.18899 10.7209 3.71029C8.14701 1.11784 7.55233 0.634666 6.51164 0.244408C5.93554 0.0214005 5.01564 -0.0622253 4.57892 0.0492783Z"
                fill="black"
              />
            </svg>

            <svg
              onClick={handleClick}
              className="cursor-pointer z-[4]"
              width="39"
              height="95"
              viewBox="0 0 39 95"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M34.6493 0.955833C33.5993 1.18813 32.029 1.9222 31.1555 2.58192C30.7002 2.93501 28.0985 5.63896 24.2795 9.71812C19.6243 14.7172 16.1677 18.9636 13.6496 22.7733C5.86296 34.5833 1.69089 48.549 0.54798 66.724C0.297098 70.7846 0.222763 73.8045 0.222763 81.0336C0.213471 87.0176 0.232055 88.2906 0.352849 88.8109C0.817445 90.9202 2.22052 91.9794 4.82226 92.1839C6.51339 92.314 7.9908 92.7507 10.1558 93.7635C10.8527 94.0887 11.6425 94.4139 11.9213 94.4976C12.9713 94.8042 13.7332 94.6184 14.3836 93.9029C15.0341 93.1781 15.1363 92.8901 17.5057 84.7968C20.507 74.5757 22.1981 69.6974 24.614 64.3081C29.3436 53.7711 32.6701 43.4664 34.7887 32.7621C35.4856 29.2497 37.6506 16.5663 38.1709 12.9703C39.1559 6.17789 39.1559 5.61108 38.0873 3.43678C37.5112 2.27529 36.7864 1.39256 36.1546 1.08592C35.7736 0.900085 35.1325 0.84433 34.6493 0.955833Z"
                fill="black"
              />
            </svg>
          </div>
          <Image
            className={`-translate-y-[3.7rem] transition-all ease-in-out duration-300 z-[2] ${
              isClicked ? "translate-y-[90px]" : ""
            }`}
            src={hat}
            alt=""
          />

          <div>
            <div
              className={`text-center transition-transform duration-700 ${
                isClicked
                  ? `-translate-y-[237px]`
                  : "-translate-y-[120px] opacity-0 z-0 transition-opacity duration-300 "
              } w-[120px] min-h-fit`}
            >
              <p
                className={`leading-2 text-[14px] ${normal_poppins.className}`}
              >
                {" "}
                <br /> {data?.cueInfo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
