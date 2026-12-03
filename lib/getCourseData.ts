import { API_ENDPOINTS } from '@/services/API_ENDPOINTS'

const getCourseData = async () => {
  try {
    const response = await fetch(`${API_ENDPOINTS.COURSE}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    if (response.ok) {
      return response.json()
    } else {
      throw new Error('Failed to fetch course data: ' + response.status)
    }
  } catch (error) {
    throw new Error('Failed to fetch course data: ' + error)
  }
}

export default getCourseData

export const getCourseDataWithParams = async (searchParams: any) => {
  try {
    if (searchParams.price) {
      if (searchParams.price === 'free') {
        searchParams.maxPrice = 0
        delete searchParams.minPrice // Ensure minPrice is removed if it exists
      } else if (searchParams.price === 'premium') {
        searchParams.minPrice = 1
        delete searchParams.maxPrice // Ensure maxPrice is removed if it exists
      }
      delete searchParams.price // Remove the original price parameter
    }

    const queryString = new URLSearchParams(searchParams).toString()

    const res = await fetch(`${API_ENDPOINTS.COURSE}?${queryString}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (res.ok) {
      return res.json()
    } else {
      throw new Error('Failed to fetch course data: ' + res.status)
    }
  } catch (error) {
    throw new Error('Failed to fetch course data: ' + error)
  }
}

export const getCourseById = async (courseId: string) => {
  try {
    const response = await fetch(`${API_ENDPOINTS.COURSE}/${courseId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    if (response.ok) {
      return response.json()
    } else {
      throw new Error('Failed to fetch course data: ' + response.status)
    }
  } catch (error) {
    throw new Error('Failed to fetch course data: ' + error)
  }
}


