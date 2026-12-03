'use client'

import { cn } from '../../../../lib/utils'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

const UpperLine = ({ className }: { className?: string }) => {
  const lineRef = useRef<SVGPathElement>(null)
  useGSAP(
    () => {
      const line = lineRef.current
      if (!line) return

      const length = line.getTotalLength()

      line.style.strokeDasharray = `${length}px`
      line.style.strokeDashoffset = `${length}px`

      gsap.to(line, {
        delay: 1.45,
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power1.inOut'
      })
    },
    { scope: lineRef }
  )
  return (
    <div className={cn('', className)}>
      <svg
        width='616'
        height='571'
        viewBox='0 0 616 571'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          ref={lineRef}
          d='M0.499914 1.36284L210.884 25.5056C212.954 25.7431 214.986 26.233 216.937 26.9645V26.9645C222.776 29.1542 227.612 33.4057 230.531 38.9165L261.191 96.7908C294.843 160.313 357.808 203.011 429.274 210.77V210.77C518.545 220.462 592.588 284.214 615.434 371.055L668 570.863'
          stroke='black'
        />
      </svg>
    </div>
  )
}

export default UpperLine
