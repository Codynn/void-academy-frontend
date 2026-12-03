'use client'

import leftWave from '@/public/assets/left-wave.svg'
import rightWave from '@/public/assets/right-wave.svg'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { bold_poppins, normal_poppins, syne, thin_poppins } from '@/lib/fonts'
import { useEffect } from "react";

const ErrorPage = ({ reset, error }: { reset: () => void; error: Error }) => {

   useEffect(()=>{
      const lastReloaded = localStorage.getItem("last500Reload");
      let doReload = false;
      if (!lastReloaded || new Date(lastReloaded).toString() === "Invalid Date") {
        doReload = true;
      } else if (Math.abs(new Date().getTime() - new Date(lastReloaded).getTime()) > 5*60*1000 ) {
        doReload = true;
      }
  
      if (doReload) {
        localStorage.setItem("last500Reload", new Date().toISOString());
        setTimeout(()=>{
          window.location.reload();
        }, 50)
      }
    }, []);

  return (
    <main
      className={`${normal_poppins.className} flex flex-col w-screen relative items-center justify-center min-h-screen`}
    >
      <Image
        src={leftWave}
        alt='left wave'
        className='absolute left-0 bottom-0'
      />
      <Image
        src={rightWave}
        alt='right wave'
        className='absolute right-0 bottom-0'
      />

      <div className='flex flex-col mt-[-130px] items-center justify-center z-[10]'>
        <div className={`${syne.className} font-bold text-[30px]`}>ERROR!</div>
        <div
          className={`text-[160px] my-[-40px] tracking-tighter ${bold_poppins.className}`}
        >
          500
        </div>

        <div className='flex gap-2 items-center'>
          <span className={`${syne.className} font-bold text-[28px]`}>
            Oops,{' '}
          </span>
          <span className='text-[24px]'>Site failed to load.</span>
        </div>

        <div
          className={`text-[#838383] mt-1 mb-4 dark:text-[rgba(255,255,255,0.6)] ${thin_poppins.className} text-[14px] max-w-[325px] text-center mx-auto`}
        >
          {error.message}
        </div>
        <Button
          className='bg-black px-9 rounded-full hover:bg-[#2b2b2b]'
          onClick={() => reset()}
        >
          Reload
        </Button>
      </div>
    </main>
  )
}

export default ErrorPage
