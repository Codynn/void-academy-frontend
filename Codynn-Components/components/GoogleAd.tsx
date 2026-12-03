'use client'

import { useEffect } from 'react'

const GoogleAd = () => {
  useEffect(() => {
    try {
      ;((window as any).adsbygoogle = (window as any).adsbygoogle || []).push(
        {}
      )
      console.clear()
      console.log('AD PUSH COMMAND EXECUTED 🎉😊🥳😊🎉')
      console.log(
        'ADSENSE SCRIPT LOADED 🎉😊🥳😊🎉',
        (window as any).adsbygoogle
      )
    } catch (err) {
      console.clear()
      console.log('ADSENSE ERROR  😭😭:', err)
    }
  }, [])

  return (
    <ins
      className='adsbygoogle'
      style={{
        display: 'block'
      }}
      data-ad-client='ca-pub-4678300682198759'
      data-ad-slot='3757509732'
      data-ad-format='auto'
      data-full-width-responsive='true'
    />
  )
}

export default GoogleAd
