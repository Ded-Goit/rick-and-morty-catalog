import { CharacterCard } from '../CharacterCard/CharacterCard.jsx'
import styles from './CharacterList.module.css'

export function CharacterList({ characters, onSelect }) {
  return (
    <ul className={styles.grid}>
      {characters.map((character) => (
        <li key={character.id} className={styles.item}>
          <CharacterCard character={character} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  )
}
