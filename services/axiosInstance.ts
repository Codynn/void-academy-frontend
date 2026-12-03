import axios from 'axios'
import { getToken } from '@/lib/auth'

let BASE_API_URL: string = ''
if (process.env.NODE_ENV == 'production')
  BASE_API_URL = process.env.NEXT_PUBLIC_PROD_BASE_URL || ''
else if (process.env.NODE_ENV == 'development')
  // BASE_API_URL = process.env.NEXT_PUBLIC_LOCAL_BASE_URL || "";
  BASE_API_URL = process.env.NEXT_PUBLIC_PROD_BASE_URL || ''

export default BASE_API_URL

export const Axios = axios.create({
  baseURL: BASE_API_URL
})

Axios.interceptors.request.use(
  (config) => {
    const token = getToken()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // if (config.url && containsBaseUrl(config.url, BASE_API_URL)) {
    //   // Remove the base URL from the config.url to avoid duplication
    //   config.url = config.url.replace(BASE_API_URL, "");
    // }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

const containsBaseUrl = (url: string, baseUrl: string) => {
  return url.startsWith(baseUrl)
}
