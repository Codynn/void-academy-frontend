import React, { useEffect, useState, useRef } from 'react'
import anchor from '../../cues-assets/Anchor.png'
import bulb from '../../cues-assets/anchorBulb.png'
import Image from 'next/image'
import { normal_poppins } from '@/lib/fonts'
import { useSection } from '@/contexts/SectionProvider'
import { useSearchParams } from 'next/navigation'

export function Anchor({ data, index }: { data: any; index: number }) {
  const [clickAnchor, setClickAnchor] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [startY, setStartY] = useState(0)
  const { setDisableContinueIndexes } = useSection()
  const searchParams = useSearchParams()
  const highestPage = Number(searchParams.get("highestPage"))
  const currentPage = Number(searchParams.get("page"))
  const containerRef = useRef<HTMLDivElement>(null)

  function handleClickAnchor() {
    setClickAnchor(!clickAnchor)
  }

  // Touch event handlers to prevent pull-to-refresh
  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault()
    setIsDragging(true)
    setStartY(e.touches[0].clientY)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    e.preventDefault()
    e.stopPropagation()
    
    const currentY = e.touches[0].clientY
    const deltaY = currentY - startY
    
    // If dragged down significantly, trigger the anchor
    if (deltaY > 50) {
      setClickAnchor(true)
      setIsDragging(false)
    }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  // Mouse event handlers for desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartY(e.clientY)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    
    const currentY = e.clientY
    const deltaY = currentY - startY
    
    if (deltaY > 50) {
      setClickAnchor(true)
      setIsDragging(false)
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (currentPage < highestPage) {
      setClickAnchor(true);
    }
  }, [currentPage, highestPage]);

  useEffect(() => {
    if (clickAnchor) {
      setDisableContinueIndexes((prev) => prev.filter((item) => item !== index));
    }
  }, [clickAnchor, index, setDisableContinueIndexes]);

  useEffect(() => {
    setDisableContinueIndexes((prev) => [...prev, index]);
  }, [index, setDisableContinueIndexes]);

  // Prevent pull-to-refresh on mobile
  useEffect(() => {
    const preventDefault = (e: Event) => {
      e.preventDefault()
    }

    // Disable overscroll behavior
    if (containerRef.current) {
      containerRef.current.style.overscrollBehavior = 'none'
    }

    // Add event listeners to prevent pull-to-refresh
    document.addEventListener('touchstart', preventDefault, { passive: false })
    document.addEventListener('touchmove', preventDefault, { passive: false })

    return () => {
      document.removeEventListener('touchstart', preventDefault)
      document.removeEventListener('touchmove', preventDefault)
    }
  }, [])

  // Add mouse event listeners for desktop drag
  useEffect(() => {
    if (isDragging) {
      const handleGlobalMouseMove = (e: MouseEvent) => {
        const currentY = e.clientY
        const deltaY = currentY - startY
        
        if (deltaY > 50) {
          setClickAnchor(true)
          setIsDragging(false)
        }
      }

      const handleGlobalMouseUp = () => {
        setIsDragging(false)
      }

      document.addEventListener('mousemove', handleGlobalMouseMove)
      document.addEventListener('mouseup', handleGlobalMouseUp)

      return () => {
        document.removeEventListener('mousemove', handleGlobalMouseMove)
        document.removeEventListener('mouseup', handleGlobalMouseUp)
      }
    }
  }, [isDragging, startY])

  return (
    <div 
      ref={containerRef}
      className='flex justify-center items-center flex-col h-[100vh]'
      style={{ 
        overscrollBehavior: 'none',
        touchAction: 'none',
        WebkitOverflowScrolling: 'touch'
      }}
    >
      <div
        className={`w-[566px] h-[401px] flex items-start justify-center relative overflow-hidden`}
      >
        <div className='w-[100px] flex justify-center'>
          <Image
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onClick={handleClickAnchor}
            className='cursor-grab select-none'
            src={anchor}
            alt='Drag to reveal tip'
            draggable={false}
            style={{ 
              touchAction: 'none',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              MozUserSelect: 'none',
              msUserSelect: 'none'
            }}
          />
        </div>

        <div className='w-[350px]'>
          <div className='flex mt-24 items-center justify-start gap-2  translate-x-4'>
            <p
              className={`${normal_poppins.className} ${
                clickAnchor ? 'translate-y-96' : ''
              } transition-transform duration-300 text-[14px] select-none`}
            >
              Pull Down the Anchor to reveal a Tip
            </p>
            <Image
              className={`-translate-y-8 ${
                clickAnchor ? 'opacity-0' : 'opacity-100'
              } transition-opacity duration-200`}
              src={bulb}
              alt=''
              draggable={false}
            />
          </div>

          <div
            className={`${
              clickAnchor ? '-translate-y-20' : '-translate-y-96'
            } transition-transform duration-200 text-center text-[14px] leading-6 font-medium`}
          >
            <p className={`w-[250px] ${normal_poppins.className} select-none`}>
              {data?.cueInfo}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
