'use client'

import { cn } from '../../../../lib/utils'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

const LowerLine = ({ className }: { className?: string }) => {
  const lineRef = useRef<SVGPathElement>(null)

  useGSAP(
    () => {
      const line = lineRef.current
      if (!line) return

      const length = line.getTotalLength()

      line.style.strokeDasharray = `${length}px`
      line.style.strokeDashoffset = `${length}px`

      gsap.to(line, {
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
        width='296'
        height='225'
        viewBox='0 0 296 225'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          ref={lineRef}
          d='M-427 -275.818L-379.185 -141.036C-349.25 -56.6579 -258.433 -10.5495 -172.649 -36.1762L-128.563 -49.346C-40.0926 -75.7752 48.2152 -7.60135 45.0427 84.6783V84.6783C42.3281 163.638 107.684 228.052 186.596 224.191L295.5 218.863'
          stroke='black'
        />
      </svg>
    </div>
  )
}

export default LowerLine
