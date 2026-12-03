'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import lightbulb from '../../cues-assets/Light Bulb.png'
import lightbulbActive from '../../cues-assets/Light Bulb Active.png'
import { normal_poppins } from '@/lib/fonts'
import { useSection } from '@/contexts/SectionProvider'
import { useSearchParams } from 'next/navigation'

export const Bulb = ({ data, index }: { data: any; index: number }) => {
  const [clickBulb, setClickBulb] = useState(false)
  const { setDisableContinueIndexes } = useSection();
  const searchParams = useSearchParams();
  const highestPage = Number(searchParams.get("highestPage"));
  const currentPage = Number(searchParams.get("page"));


  function handleClickBulb() {
    setClickBulb(!clickBulb)
  }

  useEffect(() => {
    if (clickBulb) {
      setDisableContinueIndexes((prev) => prev.filter((item) => item !== index));
    }
  }, [clickBulb, index, setDisableContinueIndexes]);

  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);

  useEffect(() => {
    if (currentPage < highestPage) {
      setClickBulb(true);
    }
  }, [currentPage, highestPage]);

  const lightRayStyles: React.CSSProperties = {
    position: 'absolute',
    top: '110px', // Adjust as needed
    left: '50%',
    transform: 'translateX(-50%)',
    width: clickBulb ? '560px' : '0', // Adjust as needed
    height: clickBulb ? '300px' : '0', // Adjust as needed
    background: '#F7D200',
    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
    opacity: clickBulb ? 0.3 : 0,
    transition: 'opacity 0.3s ease-in-out, height 0.3s, width 0.3s',
    pointerEvents: 'none'
  }

  return (
    <div className='flex justify-center items-center flex-col w-full'>
      <div className='w-[566px] h-[401px] flex flex-col items-center relative overflow-hidden'>
        <div className='flex justify-center relative'>
          <Image
            width={70}
            height={100}
            onClick={handleClickBulb}
            className={`cursor-pointer ${
              clickBulb ? 'h-[160px]' : 'h-[139px]'
            }`}
            src={clickBulb ? lightbulbActive : lightbulb}
            alt='Lamp'
          />
          <div style={lightRayStyles}></div>
        </div>
        <div
          className={`transition-all duration-700 ${
            clickBulb
              ? 'opacity-0 -translate-y-[5px]'
              : 'opacity-100 translate-y-[0]'
          }`}
        >
          {!clickBulb && (
            <div className='flex flex-col justify-center items-end w-[350px]'>
              <svg
                className='-translate-x-20 rotate-[180deg]'
                width='81'
                height='87'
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
                Click on the light bulb to reveal a tip.
              </p>
            </div>
          )}
        </div>

        <div className={`${clickBulb ? '' : 'hidden'} mt-[60px]`}>
          <p
            className={`w-[320px] leading-[22px] text-[14px] text-center ${normal_poppins.className}`}
          >
            {data?.cueInfo}
          </p>
        </div>
      </div>
    </div>
  )
}
