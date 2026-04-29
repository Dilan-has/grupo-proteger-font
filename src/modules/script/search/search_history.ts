import { addAuthHeader } from '@/modules/script/auth/interceptor'

export async function search_affiliate_history(id: number): Promise<any> {
  try {
    const response = await addAuthHeader(`http://localhost:8080/api/v1/affiliates/${id}/history`)
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    const result = await response.json()
    // The response is { id, name, cc, history: [...] }
    return result.data || result
  } catch (error) {
    console.error('Error fetching affiliate history:', error)
    return null
  }
}
