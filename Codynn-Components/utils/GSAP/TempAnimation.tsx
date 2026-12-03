'use client'

import React, { useRef, ReactElement, ReactNode } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { cn } from '../../lib/utils'

const TempAnimation = ({
  children,
  className = ''
}: {
  className?: string
  children: ReactNode
}) => {
  return <div className={cn('', className)}>{children}</div>
}

export default TempAnimation
