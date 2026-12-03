import { authHeaders } from "@/lib/auth";
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { API_ENDPOINTS } from '@/services/API_ENDPOINTS'
import BASE_API_URL from '@/services/axiosInstance'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export async function isOnBoarding(token: any) {
  try {
    const res = await fetch(`${API_ENDPOINTS.PROFILE}`, {
      headers: {
        ...authHeaders()
      }
    })
    if (res.ok) {
      const data = await res.json()
      return data?.profile?.isBoarding
    }
    throw new Error('Error fetching onboarding status')
  } catch (err) {
    throw new Error('Error fetching onboarding status')
  }
}

export async function getLeaderboardData() {
  try {
    const res = await fetch(`${API_ENDPOINTS.LEADERBOARD}`)
    if (res.ok) {
      return res.json()
    }
    return {
      error: 'Error fetching leaderboard data'
    }
  } catch (err) {
    return {
      error: 'Error fetching leaderboard data'
    }
  }
}

export const getDashboardData = async () => {
  try {
    const res = await fetch(`${BASE_API_URL}/profile/dashboardData`, {
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders()
      }
    })
    if (!res.ok) return
    const data = await res.json()
    return data
  } catch (err) {
    console.error(err)
  }
}

export const getLangauges = async () => {
  try {
    const res = await fetch(`${BASE_API_URL}/language`)
    if (!res.ok) return { languages: [] }
    return res.json()
  } catch (err) {
    return { languages: [] }
  }
}

export const getPaginatedBundles = async (page: number) => {
  try {
    const res = await fetch(`${BASE_API_URL}/challengesPaginated?page=${page}`)
    if (!res.ok) return { bundles: [] }
    return res.json()
  } catch (err) {
    return { bundles: [] }
  }
}
