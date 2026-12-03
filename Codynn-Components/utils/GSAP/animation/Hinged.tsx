'use client'

import React, { useEffect, useRef, ReactNode } from 'react'
import gsap from 'gsap'

interface Props {
  children: ReactNode
}

export default function Hinged({ children }: Props) {
  const hinged = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const currentRef = hinged.current
    if (!currentRef) return

    const xTo = gsap.quickTo(currentRef, 'x', {
      duration: 0.5,
      ease: 'power1.out'
    })
    const yTo = gsap.quickTo(currentRef, 'y', {
      duration: 0.5,
      ease: 'power1.out'
    })
    const rotateTo = gsap.quickTo(currentRef, 'rotation', {
      duration: 0.5,
      ease: 'power1.out'
    })

    const mouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { width, height, left, top } = currentRef.getBoundingClientRect()

      const xCenter = left + width / 2
      const yCenter = top + height / 2

      const x = clientX - xCenter > 0 ? 5 : 0
      const y = clientY - yCenter > 0 ? 5 : 0
      const rotation = clientY < yCenter ? -3 : 3
      xTo(x)
      yTo(y)
      rotateTo(rotation)
    }

    const mouseLeave = () => {
      gsap.to(currentRef, { x: 0, y: 0, rotation: 0, duration: 0.3 })
      xTo(0)
      yTo(0)
      rotateTo(0)
    }

    currentRef.addEventListener('mousemove', mouseMove)
    currentRef.addEventListener('mouseleave', mouseLeave)

    return () => {
      currentRef.removeEventListener('mousemove', mouseMove)
      currentRef.removeEventListener('mouseleave', mouseLeave)
    }
  }, [])

  // return React.cloneElement(children as React.ReactElement, { ref: hinged })

  return <div ref={hinged}>{children}</div>
}
