import { CharacterCard } from '../CharacterCard/CharacterCard.jsx'
import styles from './CharacterList.module.css'

export function CharacterList({ characters }) {
  return (
    <ul className={styles.grid}>
      {characters.map((character) => (
        <li key={character.id} className={styles.item}>
          <CharacterCard character={character} />
        </li>
      ))}
    </ul>
  )
}
