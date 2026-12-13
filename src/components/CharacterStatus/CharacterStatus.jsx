import { getStatus } from '../../utils/characterFields.js'
import styles from './CharacterStatus.module.css'

const STATUS_CLASS = {
  alive: styles.alive,
  dead: styles.dead,
}

export function CharacterStatus({ character, className = '' }) {
  const status = getStatus(character)
  const statusClass = STATUS_CLASS[status.toLowerCase()] ?? styles.unknown

  return (
    <span className={`${styles.status} ${className}`}>
      <span className={`${styles.dot} ${statusClass}`} aria-hidden="true" />
      {status}
    </span>
  )
}
