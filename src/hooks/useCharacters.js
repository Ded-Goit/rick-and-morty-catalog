import { useEffect, useState } from 'react'
import { fetchCharacters } from '../api/characters.js'

export function useCharacters() {
  const [characters, setCharacters] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    fetchCharacters({ signal })
      .then((results) => {
        setCharacters(results)
        setIsLoading(false)
      })
      .catch((err) => {
        // An aborted request (unmount, or StrictMode's first effect run) is not an error.
        if (signal.aborted) return

        console.error('Failed to load characters:', err)
        setError(err)
        setIsLoading(false)
      })

    return () => controller.abort()
  }, [])

  return { characters, isLoading, error }
}
