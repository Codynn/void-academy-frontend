import BASE_API_URL from '../services/baseUrl'
import { authHeaders } from './auth'

export async function updateProfile(updatedProfileData: any) {
  try {
    const res = await fetch(`${BASE_API_URL}/profile/user`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders()
      },
      body: JSON.stringify(updatedProfileData)
    })

    if (res.ok) {
      return res
    }

    throw new Error('Error updating profile')
  } catch (error) {
    throw new Error('Error updating profile')
  }
}

export async function updateTarget(target: string) {
  try {
    const res = await fetch(`${BASE_API_URL}/profile/updateStreakTarget`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders()
      },
      body: JSON.stringify({
        target
      })
    })

    if (res.ok) {
      return res
    }
    throw new Error('Error updating profile target')
  } catch (error) {
    throw new Error('Error updating profile target')
  }
}
