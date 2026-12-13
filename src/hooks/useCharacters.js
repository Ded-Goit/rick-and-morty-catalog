import { useCallback, useEffect, useState } from 'react'
import { fetchCharacters } from '../api/characters.js'

export function useCharacters(name = '') {
  // Every change of `name` starts a new request with its own id, even when the name
  // repeats an earlier one, so an old result can never pass for the current request.
  const [request, setRequest] = useState({ id: 0, name })
  if (request.name !== name) {
    // Adjusting state while rendering (React's pattern for reacting to a changed prop):
    // React re-renders right away, before the effect runs and before anything is painted.
    setRequest({ id: request.id + 1, name })
  }

  // The last settled response and the id of the request it belongs to.
  const [result, setResult] = useState({ requestId: null, characters: [], error: null })

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    fetchCharacters({ name: request.name, signal })
      .then((characters) => {
        setResult({ requestId: request.id, characters, error: null })
      })
      .catch((err) => {
        // An aborted request (unmount, a newer search, or StrictMode's first effect run) is not an error.
        if (signal.aborted) return

        console.error('Failed to load characters:', err)
        setResult({ requestId: request.id, characters: [], error: err })
      })

    return () => controller.abort()
  }, [request])

  // Repeats the current request: same name, new id. The effect re-runs (aborting any
  // request still in flight) and the old result no longer counts as current.
  const reload = useCallback(() => {
    setRequest((current) => ({ id: current.id + 1, name: current.name }))
  }, [])

  // Loading until the response to the current request has arrived.
  const isLoading = result.requestId !== request.id

  return {
    characters: isLoading ? [] : result.characters,
    isLoading,
    error: isLoading ? null : result.error,
    reload,
  }
}
