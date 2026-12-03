import { API_ENDPOINTS } from '../services/API_ENDPOINTS'

const fetchBonvelents = async () => {
  try {
    // const res = await fetch(`${API_ENDPOINTS.BENOVELENTS}`, {
    //   method: "GET",
    //   headers: {
    //     "Content-Type": "application/json",
    //   },
    // });

    const res = await fetch('https://api.codynn.com/api/benovelents')
    if (res.ok) {
      return res.json()
    } else {
      throw new Error('Failed to fetch benovelents: ' + res.status)
    }
  } catch (error) {
    throw new Error('Failed to fetch benovelents: ' + error)
  }
}

export default fetchBonvelents
