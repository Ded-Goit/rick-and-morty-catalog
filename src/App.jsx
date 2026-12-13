import { useRef, useState } from 'react'
import { CharacterList } from './components/CharacterList/CharacterList.jsx'
import { CharacterModal } from './components/CharacterModal/CharacterModal.jsx'
import { EmptyState } from './components/EmptyState/EmptyState.jsx'
import { ErrorMessage } from './components/ErrorMessage/ErrorMessage.jsx'
import { Loader } from './components/Loader/Loader.jsx'
import { SearchBar } from './components/SearchBar/SearchBar.jsx'
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle.jsx'
import { useCharacters } from './hooks/useCharacters.js'
import { useDebouncedValue } from './hooks/useDebouncedValue.js'
import { useTheme } from './hooks/useTheme.js'
import { getEmptyMessage, getResultsMessage } from './utils/resultMessages.js'
import styles from './App.module.css'

function App() {
  const { theme, toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query.trim())
  const { characters, isLoading, error, reload } = useCharacters(debouncedQuery)
  // The character object from the loaded list: the details need no extra request.
  const [selectedCharacter, setSelectedCharacter] = useState(null)
  const searchInputRef = useRef(null)
  // The card button that opened the dialog.
  const openerRef = useRef(null)

  const handleSelect = (character, opener) => {
    openerRef.current = opener
    setSelectedCharacter(character)
  }

  const handleModalClose = () => {
    const opener = openerRef.current
    openerRef.current = null
    setSelectedCharacter(null)
    // Return focus to the card that opened the dialog. Chrome does this by itself, but
    // Safari and Firefox on macOS do not focus a clicked button, so after a mouse click
    // they would put focus back on <body>. If new search results replaced the card while
    // the dialog was open, there is nothing to return to: focus the search field instead.
    if (opener?.isConnected) {
      opener.focus()
    } else {
      searchInputRef.current?.focus()
    }
  }

  let content
  // Text for the persistent live region; empty while loading or on error
  // (Loader and ErrorMessage announce those states themselves).
  let announcement = ''
  if (isLoading) {
    content = <Loader />
  } else if (error) {
    content = <ErrorMessage onRetry={reload} />
  } else if (characters.length === 0) {
    content = <EmptyState query={debouncedQuery} />
    announcement = getEmptyMessage(debouncedQuery)
  } else {
    content = <CharacterList characters={characters} onSelect={handleSelect} />
    announcement = getResultsMessage(characters.length, debouncedQuery)
  }

  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Rick and Morty Characters</h1>
        <div className={styles.toggle}>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>
      <SearchBar ref={searchInputRef} value={query} onChange={setQuery} />
      {/* Always mounted, so screen readers reliably announce changes to its text. */}
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
      {content}
      {selectedCharacter && (
        <CharacterModal character={selectedCharacter} onClose={handleModalClose} />
      )}
    </main>
  )
}

export default App
