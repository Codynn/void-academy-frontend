import { normal_poppins } from '../../../lib/fonts'
import { cn } from '../../../lib/utils'
import React from 'react'

interface GlowButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  className?: string
}

const GlowButton = ({ children, className }: GlowButtonProps) => {
  return (
    <button
      // style={{
      //   backgroundImage: 'conic-gradient(#04b0ee 20deg, transparent 120deg)'
      // }}
      className={cn(
        `relative animate-glow-border shadow-sm shadow-[#00B2FF] ${normal_poppins.className} bg-black border-glow text-white text-[14px] rounded-full flex items-center justify-center py-2 px-6 overflow-hidden glow-border`,
        className
      )}
    >
      {children}
    </button>
  )
}

export default GlowButton
