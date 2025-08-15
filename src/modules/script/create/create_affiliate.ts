import { addAuthHeader } from '@/modules/script/auth/interceptor'

export const createAffiliate = async (affiliate: Affiliate): Promise<any> => {
  try {
    const response = await addAuthHeader(`http://localhost:8080/api/v1/affiliates`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(affiliate)
    })
    console.log(JSON.stringify(affiliate))
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error('Error creating affiliate:', error)
    // Re-throw the error so it can be caught by the calling function
    throw error;
  }
}