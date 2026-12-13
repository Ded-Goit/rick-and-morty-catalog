export function getEmptyMessage(query) {
  return query ? `No characters found for “${query}”.` : 'No characters available.'
}

// Describes what is on screen: the API returns one page (up to 20) of the matches.
export function getResultsMessage(count, query) {
  const noun = count === 1 ? 'character' : 'characters'
  return query ? `Showing ${count} ${noun} matching “${query}”.` : `Showing ${count} ${noun}.`
}
