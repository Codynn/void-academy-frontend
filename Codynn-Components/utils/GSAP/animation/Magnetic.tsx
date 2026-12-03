'use client'

import React, { useEffect, useRef, ReactNode } from 'react'
import gsap from 'gsap'
import { cn } from '../../../lib/utils'

interface Props {
  children: ReactNode
  className?: string
}

export default function Magnetic({ children, className = '' }: Props) {
  const magnetic = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const currentRef = magnetic.current
    if (!currentRef) return

    const xTo = gsap.quickTo(currentRef, 'x', {
      duration: 1.5,
      ease: 'elastic.out(1, 0.3)'
    })
    const yTo = gsap.quickTo(currentRef, 'y', {
      duration: 1.5,
      ease: 'elastic.out(1, 0.3)'
    })

    const mouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { height, width, left, top } = currentRef.getBoundingClientRect()
      const x = clientX - (left + width / 2)
      const y = clientY - (top + height / 2)
      xTo(x)
      yTo(y)
    }

    const mouseLeave = () => {
      gsap.to(currentRef, { x: 0, duration: 0.3 })
      gsap.to(currentRef, { y: 0, duration: 0.3 })
      xTo(0)
      yTo(0)
    }

    currentRef.addEventListener('mousemove', mouseMove)
    currentRef.addEventListener('mouseleave', mouseLeave)

    return () => {
      currentRef.removeEventListener('mousemove', mouseMove)
      currentRef.removeEventListener('mouseleave', mouseLeave)
    }
  }, [])

  return (
    <div ref={magnetic} className={cn('', className)}>
      {children}
    </div>
  )
}
