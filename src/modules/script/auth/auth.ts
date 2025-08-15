interface Credentials {
  username: string;
  password: string;
}

export const login = async (credentials: Credentials): Promise<any> => {
  try {
    const response = await fetch('http://localhost:8080/api/v1/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(credentials)
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      const errorMessage = errorData?.message || 'Credenciales incorrectas';
      throw new Error(errorMessage);
    }

    const data = await response.json()

    if (!data.token) {
      throw new Error('No se recibió el token del servidor')
    }

    localStorage.setItem('token', data.token)
    return data

  } catch (err: any) {
    if (err instanceof TypeError) {
      throw new Error('No se pudo conectar al servidor')
    }

    throw err
  }
}
