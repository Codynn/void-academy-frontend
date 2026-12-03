'use server'

import { cookies, headers } from 'next/headers'
import { Axios } from './axiosInstance'
import { revalidatePath } from 'next/cache'

const BASE_API_URL = 'https://api.codynn.com/api'

export const uploadToCloudinary = async (data: FormData) => {
  const file = data.get('file') as File
  const schema = new FormData()
  schema.append('file', file)
  schema.append('upload_preset', 'oenqkbeb')
  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/dohth1rzz/image/upload`,
      {
        method: 'POST',
        body: schema
      }
    )
    const data = await res.json()
    if (res.ok) {
      return data.secure_url
    } else {
      throw new Error('Failed to update profile picture')
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to update profile picture')
  }
}

export const uploadPaymentReceipt = async (img: string, amount: number) => {
  try {
    const res = await fetch(`${BASE_API_URL}/purchase`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        authorization: `Bearer ${cookies().get('token')?.value}`
      },
      body: JSON.stringify({
        purchaseImage: img,
        amount: amount
      })
    })
    if (!res.ok) throw new Error('Failed to update profile picture')
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to update profile picture')
  }
}

export const updateTarget = async (target: number) => {
  const res = await Axios.patch(
    `/profile/updateStreakTarget`,
    { target },
    {
      headers: {
        Authorization: `Bearer ${cookies().get('token')?.value}`
      }
    }
  )
  return res.data
}

export const getDashboardData = async () => {
  const res = await Axios.get('/profile/dashboardData', {
    headers: {
      Authorization: `Bearer ${cookies().get('token')?.value}`
    }
  })
  return res.data?.profile?.streak
}

export const getEnrolledCourses = async () => {
  try {
    const res = await Axios.get('/enroll/user/courses?populateCourse=true', {
      headers: {
        Authorization: `Bearer ${cookies().get('token')?.value}`
      }
    })
    return res.data
  } catch (error) {
    console.log(error)
  }
}
