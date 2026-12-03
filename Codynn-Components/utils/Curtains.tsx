'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const Curtains = () => {
  useGSAP(() => {
    gsap.from('.curtains-children', {
      height: '200vh',
      stagger: 0.1,
      duration: 1.3
    })
  })

  return (
    <div className='grid grid-cols-12 z-10 h-[100px] max-w-screen'>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
      <div className='bg-black h-0 curtains-children'></div>
    </div>
  )
}

export default Curtains
