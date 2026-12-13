const API_URL = import.meta.env.VITE_API_URL ?? 'https://rickandmortyapi.com/api'
const NO_MATCHES_ERROR = 'There is nothing here'

export async function fetchCharacters({ name, signal } = {}) {
  const trimmedName = typeof name === 'string' ? name.trim() : ''
  const query = trimmedName ? `?${new URLSearchParams({ name: trimmedName })}` : ''

  const response = await fetch(`${API_URL}/character${query}`, { signal })

  // The API answers 404 {"error":"There is nothing here"} when a filter matches no characters:
  // that is an empty result. Any other 404 (wrong URL, proxy page) is a real error.
  if (response.status === 404 && trimmedName) {
    const body = await response.json().catch((err) => {
      if (err.name === 'AbortError') throw err
      return null // Not JSON, so not the API's "no matches" answer.
    })

    if (body?.error === NO_MATCHES_ERROR) {
      return []
    }
  }

  if (!response.ok) {
    throw new Error(`Request failed with HTTP ${response.status}`)
  }

  const data = await response.json()

  if (!Array.isArray(data?.results)) {
    throw new Error('Unexpected API response: "results" is not an array')
  }

  return data.results
}
