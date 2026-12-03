'use client'

import React from 'react'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Pendulum = ({ children }: { children: React.ReactNode }) => {
  const versusFrameRef = useRef<any>(null)

  useGSAP(() => {
    if (!versusFrameRef.current) return

    gsap.from(versusFrameRef.current, {
      duration: 1.5,
      transformOrigin: '60% 0%',
      rotation: 20,
      yoyo: true,
      repeat: -1,
      ease: 'power1.inOut'
    })
  })
  return <div ref={versusFrameRef}>{children}</div>
}

export default Pendulum
