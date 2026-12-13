import { getDisplayName, getText } from '../../utils/characterFields.js'
import { CharacterStatus } from '../CharacterStatus/CharacterStatus.jsx'
import styles from './CharacterCard.module.css'

export function CharacterCard({ character, onSelect }) {
  const name = getDisplayName(character)
  const image = getText(character.image)
  const species = getText(character.species)

  return (
    // The hover lift is triggered on this wrapper, which does not move, so a pointer near
    // the card's bottom edge stays over it while the card rises.
    <div className={styles.root}>
      <article className={styles.card}>
        {image && <img className={styles.image} src={image} alt={name} loading="lazy" width="300" height="300" />}
        <div className={styles.body}>
          <h2 className={styles.name}>
            {/* Its ::after covers the whole card, so a click anywhere on the card opens the details. */}
            <button type="button" className={styles.trigger} aria-haspopup="dialog" onClick={(event) => onSelect?.(character, event.currentTarget)}>
              {name}
            </button>
          </h2>
          <p className={styles.status}>
            <CharacterStatus character={character} />
          </p>
          {species && <p className={styles.species}>{species}</p>}
        </div>
      </article>
    </div>
  )
}
