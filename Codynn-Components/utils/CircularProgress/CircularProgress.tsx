'use client'
import React, { useEffect, useRef } from 'react'
import './styles.css'

export default function CircularProgress({ val }: { val: number }) {
  const progressRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.background = `conic-gradient(black 0% ${val}%,#d9d9d9 ${val}% 100%)`
    }
  }, [val])
  return (
    // <div ref={progressRef} className="circle">
    //   <div className="innerCircle"></div>
    // </div>
    <div
      ref={progressRef}
      className='w-[81px] h-[81px] min-w-[81px] transition-all duration-600 rounded-full bg-black '
    >
      <div className='w-[calc(100%-10px)] h-[calc(100%-10px)] m-[5px] rounded-full bg-white z-10 flex items-center justify-center dark:bg-[#1f1f1f] '>
        <span className=' text-black z-50 dark:text-[#f5f5f5]'>{val}%</span>
      </div>
    </div>
  )
}
