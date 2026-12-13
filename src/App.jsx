import { CharacterList } from './components/CharacterList/CharacterList.jsx'
import { ErrorMessage } from './components/ErrorMessage/ErrorMessage.jsx'
import { Loader } from './components/Loader/Loader.jsx'
import { useCharacters } from './hooks/useCharacters.js'
import styles from './App.module.css'

function App() {
  const { characters, isLoading, error } = useCharacters()

  let content
  if (isLoading) {
    content = <Loader />
  } else if (error) {
    content = <ErrorMessage />
  } else {
    content = <CharacterList characters={characters} />
  }

  return (
    <main className={styles.app}>
      <h1 className={styles.title}>Rick and Morty Characters</h1>
      {content}
    </main>
  )
}

export default App
