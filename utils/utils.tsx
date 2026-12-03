import { RefObject } from 'react'
import { AiOutlineBulb } from 'react-icons/ai'
import { FaCheckCircle } from 'react-icons/fa'
import { IoPlayCircleOutline } from 'react-icons/io5'
import { MdOutlineFileCopy, MdOutlineQuiz } from 'react-icons/md'

export function findIconChapterSidebar(
  iconName: string,
  pageCompletion: boolean
) {
  if (pageCompletion)
    return (
      <span style={{ color: '#04cd00' }} className='text-[#04CD00]'>
        <FaCheckCircle />
      </span>
    )
  switch (iconName) {
    case 'reading':
      return <MdOutlineFileCopy />
    case 'video':
      return <IoPlayCircleOutline />

    case 'quiz':
      return <MdOutlineQuiz />
    case 'cues':
      return <AiOutlineBulb />
  }
}

export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Usage example:
// delay(3000).then(() => {
// });
