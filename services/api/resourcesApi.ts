import { Axios } from '../axiosInstance'

const RESOURCES_API_URL = 'https://api.codynn.com/resources/api'

export async function getAlgorithmCategories() {
  try {
    const res = await Axios.get(`/algorithm/category`)
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getAlgorithmsByCategory(category: string | null) {
  try {
    const url = category ? `/algorithms?category=${category}` : '/algorithms'
    const res = await Axios.get(url)
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getAlgorithmByID(id: string) {
  try {
    const res = await Axios.get(`/algorithm/${id}`)
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getDataStructuresCategories() {
  try {
    const res = await Axios.get(`/datastructure/category`)
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getDataStructuresByCategory(category: string | null) {
  try {
    const url = category
      ? `/datastructures?category=${category}`
      : '/datastructures'
    const res = await Axios.get(url)
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getDataStrcuturesByID(id: string) {
  try {
    const res = await Axios.get(`/datastructure/${id}`)
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getScripts() {
  try {
    const res = await Axios.get(`/simpleProjects`)
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getScriptsCategories() {
  try {
    const res = await Axios.get('/simpleProjects/category')
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getScriptsByID(id: string) {
  try {
    const res = await Axios.get(`/simpleProjects/${id}`)
    return res.data
  } catch (error) {
    return { data: [] }
  }
}

export async function getJobRoles() {
  try {
    const res = await fetch(`${RESOURCES_API_URL}/jobroles/get`)

    if (!res.ok) {
      return { jobRoles: [] }
    }
    return res.json()
  } catch (error) {
    return { jobRoles: [] }
  }
}

export async function getInterviewQuestions() {
  try {
    const res = await fetch(`${RESOURCES_API_URL}/interviewQuestions/get`)
    if (res.ok) {
      return res.json()
    }
    return { questions: [] }
  } catch (error) {
    return { questions: [] }
  }
}

export async function getVideos() {
  try {
    const res = await fetch(`${RESOURCES_API_URL}/videos/get`)

    if (res.ok) {
      return res.json()
    }
    return { videos: [] }
  } catch (error) {
    return { videos: [] }
  }
}

export async function getLanguages() {
  try {
    const res = await fetch(`${RESOURCES_API_URL}/languages/getlanguage`)

    if (res.ok) {
      return res.json()
    }
    return { getAllLanguages: [] }
  } catch (error) {
    return { getAllLanguages: [] }
  }
}
