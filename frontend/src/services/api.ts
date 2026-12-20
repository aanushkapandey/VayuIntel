const API_BASE_URL = 'http://localhost:8080/api'

export async function fetchHealth(): Promise<string> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`)
    if (!response.ok) {
      throw new Error('Health check failed')
    }
    return await response.text()
  } catch (error) {
    console.error('API health check error:', error)
    return 'API not available'
  }
}
