import styles from './CharacterCard.module.css'

const STATUS_CLASS = {
  alive: styles.alive,
  dead: styles.dead,
}

export function CharacterCard({ character }) {
  const { name, image, species } = character
  const status = (typeof character.status === 'string' && character.status.trim()) || 'unknown'
  const statusClass = STATUS_CLASS[status.toLowerCase()] ?? styles.unknown

  return (
    <article className={styles.card}>
      <img className={styles.image} src={image} alt={name} loading="lazy" width="300" height="300" />
      <div className={styles.body}>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.status}>
          <span className={`${styles.dot} ${statusClass}`} aria-hidden="true" />
          {status}
        </p>
        <p className={styles.species}>{species}</p>
      </div>
    </article>
  )
}
