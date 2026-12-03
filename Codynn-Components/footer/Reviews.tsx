'use client'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import whiteArrow from './whiteArrow.svg'
import { syne } from '../lib/fonts'
import fetchBonvelents from '../lib/getBenovelents'

type Review = {
  name: string
  _id: string
  approved: boolean
  message: string
}

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [reviews, setReviews] = useState<Review[]>([])

  useEffect(() => {
    async function fetchData() {
      const data = await fetchBonvelents()
      setReviews(data?.benovelents)
    }
    fetchData()
  }, [])

  const reviewRef = useRef(null)

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % reviews.length
    gsap.to(reviewRef.current, {
      y: 100,
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        setCurrentIndex(nextIndex)
        gsap.fromTo(
          reviewRef.current,
          { y: -100, opacity: 0, duration: 0.5 },
          {
            y: 0,
            opacity: 1
          }
        )
      }
    })
  }

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + reviews.length) % reviews.length
    gsap.to(reviewRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        setCurrentIndex(prevIndex)
        gsap.fromTo(
          reviewRef.current,
          { y: 100, opacity: 0, duration: 0.5 },
          {
            y: 0,
            opacity: 1
          }
        )
      }
    })
  }

  useEffect(() => {
    gsap.fromTo(reviewRef.current, { opacity: 0 }, { opacity: 1, duration: 1 })
  }, [])
  if (reviews.length === 0) return <div>No Reviews</div>
  return (
    <div className='w-[70vw] sm-1:w-[90vw] mx-auto'>
      <div className='flex items-center justify-between'>
        <div
          onClick={handlePrev}
          className='flex cursor-pointer p-4 bg-[#363636] rounded-full '
        >
          <Image src={whiteArrow} className='rotate-[-90deg]' alt='arrow' />
        </div>

        <div
          ref={reviewRef}
          className={`${syne.className} w-[70%] text-white text-center }`}
        >
          <div className={`text-[26px] mt-2 pb-6`}>
            {reviews[currentIndex]?.name}
          </div>
          <div className='text-[15px] break-words tracking-wide font-normal'>
            {reviews[currentIndex]?.message}
          </div>
        </div>

        <div
          onClick={handleNext}
          className='flex p-4 bg-[#363636] cursor-pointer rounded-full '
        >
          <Image src={whiteArrow} className='rotate-[90deg]' alt='arrow' />
        </div>
      </div>
    </div>
  )
}

export default Reviews
