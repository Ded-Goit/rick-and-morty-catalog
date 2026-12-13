import styles from './ErrorMessage.module.css'

export function ErrorMessage() {
  return (
    <div className={styles.error} role="alert">
      <p className={styles.title}>Couldn't load characters.</p>
      <p className={styles.text}>Something went wrong. Please try again later.</p>
    </div>
  )
}
