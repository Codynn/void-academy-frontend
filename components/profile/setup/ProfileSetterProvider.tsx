'use client'

import React, { createContext, useContext, useState } from 'react'

interface ProfileSetterContextI {
  handleLanguage: (language: string) => void
  handleTarget: (target: number) => void
  handleUsername: (username: string) => void
  handleNextPage: (pageNumber: number) => void
  handlePfpUrl: (pfpUrl: string) => void
  handleLanguageId: (languageId: string) => void
  handleIsSubmitting: (isSubmitting: boolean) => void
  target: number
  username: string
  language: string
  languageId: string
  isSubmitting: boolean
  pfpUrl: any
  pageNumber: number
}

const ProfileSetterContext = createContext<ProfileSetterContextI | null>(null)

const ProfileSetterProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState('')
  const [languageId, setLanguageId] = useState('')
  const [target, setTarget] = useState(0)
  const [username, setUsername] = useState('')
  const [pageNumber, setPageNumber] = useState(0)
  const [pfpUrl, setPfpUrl] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleIsSubmitting = (isSubmitting: boolean) =>
    setIsSubmitting(isSubmitting)
  const handleLanguage = (language: string) => setLanguage(language)
  const handleTarget = (target: number) => setTarget(target)
  const handleUsername = (username: string) => {
    setUsername(username)
  }
  const handleNextPage = (pageNumber: number) => setPageNumber(pageNumber)
  const handlePfpUrl = (pfpUrl: string) => setPfpUrl(pfpUrl)

  const handleLanguageId = (languageId: string) => setLanguageId(languageId)

  return (
    <ProfileSetterContext.Provider
      value={{
        handleLanguageId,
        handleLanguage,
        handleTarget,
        handleUsername,
        handlePfpUrl,
        handleNextPage,
        handleIsSubmitting,
        target,
        isSubmitting,
        username,
        languageId,
        pfpUrl,
        language,
        pageNumber
      }}
    >
      {children}
    </ProfileSetterContext.Provider>
  )
}

export { ProfileSetterProvider, ProfileSetterContext, useProfileSetterContext }

function useProfileSetterContext(): ProfileSetterContextI {
  const context = useContext(ProfileSetterContext)
  if (!context) {
    throw new Error('ProfileSetterContext is not available')
  }
  return context
}
