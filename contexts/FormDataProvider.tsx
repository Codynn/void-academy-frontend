'use client'

import { createContext, useContext, useState } from 'react'

interface FormDataContextProps {
  signInFormData: any
  updateFormData: (data: any) => void
}

const FormDataContext = createContext<FormDataContextProps>({
  signInFormData: {},
  updateFormData: () => {}
})

export const FormDataProvider = ({
  children
}: {
  children: React.ReactNode
}) => {
  const [signInFormData, setSignInFormData] = useState<any>()

  const updateFormData = (data: any) => {
    setSignInFormData(data)
  }

  return (
    <FormDataContext.Provider value={{ signInFormData, updateFormData }}>
      {children}
    </FormDataContext.Provider>
  )
}

export const useFormDataContext = () => useContext(FormDataContext)
