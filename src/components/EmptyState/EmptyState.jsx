import { getEmptyMessage } from '../../utils/resultMessages.js'
import styles from './EmptyState.module.css'

// No live-region role here: App announces results through its own persistent live region.
export function EmptyState({ query }) {
  return <p className={styles.empty}>{getEmptyMessage(query)}</p>
}
