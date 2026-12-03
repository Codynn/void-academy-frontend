'use client'
// components/Proximity.tsx

import React, { useRef, ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { cn } from '../../../lib/utils'

interface ProximityProps {
  children: ReactNode
  className?: string
}

const Proximity: React.FC<ProximityProps> = ({ children, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const container = containerRef.current
    if (!container) return

    const xTo = gsap.quickTo(container, 'x', {
      duration: 1.5,
      ease: 'elastic.out(1, 0.3)'
    })

    const yTo = gsap.quickTo(container, 'y', {
      duration: 1.5,
      ease: 'elastic.out(1, 0.3)'
    })

    const mouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { height, width, left, top } = container.getBoundingClientRect()
      const x = clientX - (left + width / 2)
      const y = clientY - (top + height / 2)
      xTo(x * 0.005)
      yTo(y * 0.005)
    }

    const mouseLeave = () => {
      gsap.to(container, { x: 0, duration: 0.3 })
      gsap.to(container, { y: 0, duration: 0.3 })
      xTo(0)
      yTo(0)
    }

    window.addEventListener('mousemove', mouseMove)

    return () => {
      window.removeEventListener('mousemove', mouseMove)
    }
  })

  return (
    <div className={cn('', className)} ref={containerRef}>
      {children}
    </div>
  )
}

export default Proximity
