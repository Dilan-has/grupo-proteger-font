import { addAuthHeader } from '@/modules/script/auth/interceptor'

export async function search_organizations(): Promise<any> {
  try {
    const response = await addAuthHeader(`http://localhost:8080/api/v1/organizations`)
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    const result = await response.json()
    return result.data || result
  } catch (error) {
    console.error('Error fetching organizations:', error)
    return []
  }
}

export async function search_organization_id(id: number): Promise<any> {
  try {
    const response = await addAuthHeader(`http://localhost:8080/api/v1/organizations/${id}`)
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    const result = await response.json()
    return result.data || result
  } catch (error) {
    console.error('Error fetching organization:', error)
    return null
  }
}
