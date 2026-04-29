import { addAuthHeader } from '@/modules/script/auth/interceptor'

export const createLegalRep = async (legalRep: any): Promise<any> => {
  try {
    const response = await addAuthHeader(`http://localhost:8080/api/v1/legal-reps`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: legalRep.name,
        cc: legalRep.cc
      })
    })
    console.log('Legal Rep Created:', JSON.stringify(legalRep))
    if (!response.ok) {
      throw new Error('Network response was not ok')
    }
    return await response.json()
  } catch (error) {
    console.error('Error creating legal rep:', error)
    throw error
  }
}
