const API_URL = import.meta.env.VITE_API_URL ?? 'https://rickandmortyapi.com/api'

export async function fetchCharacters({ signal } = {}) {
  const response = await fetch(`${API_URL}/character`, { signal })

  if (!response.ok) {
    throw new Error(`Request failed with HTTP ${response.status}`)
  }

  const data = await response.json()

  if (!Array.isArray(data?.results)) {
    throw new Error('Unexpected API response: "results" is not an array')
  }

  return data.results
}
