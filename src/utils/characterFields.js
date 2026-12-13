// Safe readers for character fields: the API data is trusted to be mostly well-formed,
// but a missing, null or blank value must never show up as an empty row or "undefined".

/** Trimmed text, or null when the value is not a non-blank string. */
export function getText(value) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed || null
}

export function getDisplayName(character) {
  return getText(character?.name) ?? 'Unknown character'
}

export function getStatus(character) {
  return getText(character?.status) ?? 'unknown'
}

/** Number of episodes the character appears in, or null when the list is missing. */
export function getEpisodeCount(character) {
  return Array.isArray(character?.episode) ? character.episode.length : null
}

export function formatEpisodes(count) {
  return count === 1 ? '1 episode' : `${count} episodes`
}
