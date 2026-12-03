import React from 'react'
import cvFileLogo from '@/public/course/cv-file-logo.png'
import Image from 'next/image'
import { Progress } from '@/components/ui/progress'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

const CompletedCourseCard = ({courseData}:{courseData:any}) => {
  return (
    <Link
      href={'/' + courseData?.courseId?.slug}
      className='rounded-[15px] flex flex-col gap-4 shadow-2xl p-5 border border-green-500'
    >
      <div className='flex justify-between items-center'>
        <div className='flex items-center gap-4'>
          <Image src={cvFileLogo} alt='cv-file-logo' />
          <div>
            <div className='font-bold text-[18px]'>
              {courseData?.courseId?.courseName ?? 'No Title'}
            </div>
            <div className='text-[14px] text-green-500'>*Completed</div>
          </div>
        </div>

        <ChevronRight size={28} />
      </div>

      <div className='flex gap-4 mt-4 w-[90%] items-center'>
        <Progress color='#22C55E' value={100} />
        <div className={`text-[16px] tracking-wider text-green-500`}>100%</div>
      </div>
    </Link>
  )
}

export default CompletedCourseCard
