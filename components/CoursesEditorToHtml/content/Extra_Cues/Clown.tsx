import React, { useEffect, useState } from 'react'
import joker from '../../cues-assets/joker.png'
import jokerNose from '../../cues-assets/jokerNose.png'
import Image from 'next/image'
import { normal_poppins } from '@/lib/fonts'
import { useSection } from "@/contexts/SectionProvider";
import { useSearchParams } from "next/navigation";

export function Clown({ data, index }: { data: any; index: number }) {
  const [clickNose, setClickNose] = useState(false)
  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));

  const { setDisableContinueIndexes } = useSection();

  function handleNoseClick() {
    setClickNose(!clickNose)
  }

  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);

  useEffect(() => {
    if (currentPage < highestPage) {
      setClickNose(true);
    }
  }, [currentPage, highestPage]);

  useEffect(() =>{
    if (clickNose) {
      setDisableContinueIndexes((prev) =>
        prev.filter((item) => item !== index)
      );
    }
  },[clickNose, index, setDisableContinueIndexes])

  return (
    <div className='flex justify-center items-center flex-col w-full h-full'>
      <div className='relative overflow-hidden'>
        <div className={`w-[566px] h-[401px] flex flex-col items-center `}>
          <div className={`${clickNose ? 'hidden' : 'pt-[34px]'}`}>
            <div>
              <Image className='relative' src={joker} alt='' />
              <Image
                onClick={handleNoseClick}
                className='absolute z-[4] cursor-pointer left-[280px] top-[160px]'
                src={jokerNose}
                alt=''
              />
            </div>
            <div
              className={`transition-all duration-700 -translate-y-20 flex flex-col justify-center translate-x-0 right-4 ${
                clickNose
                  ? 'opacity-0 -translate-y-[5px]'
                  : 'opacity-100 translate-y-[0]'
              }`}
            >
              {!clickNose && (
                <div className='flex flex-col -translate-y-[70px] -translate-x-3 items-end w-[279px]'>
                  <svg
                    className='translate-x-6 -translate-y-4 rotate-[180deg] '
                    width='100'
                    height='100'
                    viewBox='0 0 68 100'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      d='M18.2798 61.5649L18.8709 60.7583L18.2798 61.5649ZM66.9662 98.1253C67.512 98.0412 67.8863 97.5305 67.8022 96.9847L66.4314 88.0897C66.3472 87.5439 65.8366 87.1696 65.2907 87.2537C64.7449 87.3378 64.3706 87.8485 64.4547 88.3943L65.6732 96.301L57.7666 97.5195C57.2207 97.6037 56.8464 98.1143 56.9306 98.6602C57.0147 99.206 57.5254 99.5803 58.0712 99.4962L66.9662 98.1253ZM17.6886 62.3714L66.2227 97.9436L67.405 96.3305L18.8709 60.7583L17.6886 62.3714ZM11.277 0.389392C-5.34156 18.8789 -2.3628 47.6751 17.6886 62.3714L18.8709 60.7583C-0.226138 46.7615 -3.06312 19.3358 12.7645 1.72635L11.277 0.389392Z'
                      fill='black'
                    />
                  </svg>
                  <p className='font-medium text-[18px] leading-[22px]'>
                    Click on my nose to Bust a myth!
                  </p>
                </div>
              )}
            </div>
          </div>

          <div
            className={`${
              clickNose
                ? 'w-[700px] h-[700px] bg-fuchsia-600'
                : 'overflow-hidden rounded-full w-0 h-0'
            } absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-[300ms] linear text-center flex items-center justify-center`}
          >
            <p
              className={`${normal_poppins.className} ${
                clickNose ? 'opacity-100' : 'opacity-0'
              } transition-all duration-[1000ms] text-white w-[400px]`}
            >
              {data?.cueInfo}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
