import React from 'react'
import cvFileLogo from '@/public/course/cv-file-logo.png'
import Image from 'next/image'
import { Progress } from '@/components/ui/progress'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { getCourseById } from '@/lib/getCourseData'

const OnGoingCourseCard = async ({courseData}:{courseData:any}) => {

  // console.log("Datakjlkjdf:",data)
  return (
    <Link
      href={'/' + courseData?.courseId?.slug}
      className='rounded-[15px] flex flex-col gap-4 shadow-2xl p-5 border border-[#ccc] dark:border-[#454545]'
    >
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-4'>
          <Image src={cvFileLogo} alt='cv-file-logo' />
          <div>
            <div className='font-bold text-[18px]'>
              {courseData?.courseId?.courseName ?? 'No Title'}
            </div>
            <div className='text-[14px] opacity-80 flex gap-2 flex-wrap'>
              {
                courseData?.courseId?.courseCategory?.map((category: any) => (
                  <span key={category._id}>{category.name}</span>
                ))
              }
            </div>
          </div>
        </div>

        <ChevronRight size={28} />
      </div>

      <div className='flex gap-4 mt-4 w-[90%] items-center'>
        <Progress value={courseData?.progress} max={100} />
        <div className={`text-[16px] tracking-wider text-[#5c5c5c] dark:text-[rgba(255,255,255,0.8)]`}>
          {courseData?.progress.toFixed(0)}%
        </div>
      </div>
    </Link>
  )
}

export default OnGoingCourseCard
