import 'server-only'
import BASE_API_URL from '../axiosInstance'

export async function getAllQuestionSlugs(): Promise<QuestionSlug[] | null> {
  try {
    const response = await fetch(`${BASE_API_URL}/question/slugs`)
    if (response.ok) {
      const questionsSlugRes = await response.json()
      return questionsSlugRes
    }
  } catch (err) {}
  return null
}
