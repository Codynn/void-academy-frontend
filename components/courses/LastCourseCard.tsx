import React from 'react'
import cvFileLogo from '@/public/course/cv-file-logo.png'
import Image from 'next/image'
import { Progress } from '@/components/ui/progress'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { getCourseById } from '@/lib/getCourseData'

const LastCourseCard = async ( {lastCourse}:{lastCourse: any}) => {
  // const res = await getCourseById(props.courseId)
  // const data = res?.foundCourse
  return (
    <Link
      href={'/' + lastCourse?.courseId?.slug}
      className='rounded-[15px] relative text-white flex flex-col gap-4 shadow-2xl p-5 bg-gradient-to-r from-[#252525] to-[#3c3c3c]'
    >
      <div className='rounded-full px-3 py-1 text-[11px] absolute left-10 -top-3 bg-red-500'>
        recently opened
        
      </div>
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-4'>
          <Image
            className='invert contrast-200'
            src={cvFileLogo}
            alt='cv-file-logo'
          />
          <div>
            <div className='font-bold text-[18px]'>
              {lastCourse?.courseId?.courseName ?? 'No Title'}
            </div>
            <div className='text-[14px] opacity-80'>
              {
                lastCourse?.courseId?.courseCategory?.map((category: any) => (
                  <span key={category._id}>{category.name}</span>
                ))
              }
             
             
            </div>
          </div>
        </div>

        <ChevronRight size={28} />
      </div>

      <div className='border-b w-[98%] border-[#858585] mt-4 mb-1 dark:border-[#454545]' />

      <div className='flex gap-4 w-[99%] items-center'>
        <Progress color='#ffffff' value={lastCourse?.progress} max={100} />
        <div className={`text-[16px] tracking-wider text-[#8b8b8b] dark:text-[rgba(255,255,255,0.6)]`}>
          {lastCourse?.progress.toFixed(0)}%
        </div>
      </div>
    </Link>
  )
}

export default LastCourseCard
