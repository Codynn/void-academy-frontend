'use client'

import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Star = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (ref.current) {
      gsap.from(ref.current, {
        motionPath: {
          path: '.star-path',
          align: '.star-path'
        },
        duration: 2.5
      })
    }
  })

  return (
    <div>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        version='1.1'
        className='absolute opacity-0 translate-x-[-780px] translate-y-[-490px]'
        viewBox='0 0 800 400'
      >
        <path
          className='star-path'
          d='M484.75335693359375,303.1390075683594C474.8878885904948,302.2421468098958,439.9103240966797,306.42749786376953,425.560546875,297.7578430175781C411.2107696533203,289.0881881713867,404.3348134358724,271.0014953613281,398.6546936035156,251.12107849121094C392.9745737711589,231.24066162109375,394.17041015625,201.34529749552408,391.4798278808594,178.475341796875C388.78924560546875,155.60538609822592,390.732426961263,128.69955190022787,382.5111999511719,113.9013442993164C374.28997294108075,99.10313669840495,348.87892150878906,93.72197087605794,342.1524658203125,89.68609619140625'
          fill='none'
          strokeWidth='1'
          stroke='url("#SvgjsLinearGradient1013")'
          strokeLinecap='round'
          transform='matrix(0.7737809374999999,0,0,0.7737809374999999,93.53092999958994,44.45970884153368)'
        ></path>
        <defs>
          <linearGradient id='SvgjsLinearGradient1013'>
            <stop stopColor='hsl(37, 99%, 67%)' offset='0'></stop>
            <stop stopColor='hsl(316, 73%, 52%)' offset='1'></stop>
          </linearGradient>
        </defs>
      </svg>

      <div ref={ref}>{children}</div>
    </div>
  )
}

export default Star
