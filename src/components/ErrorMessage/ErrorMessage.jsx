import styles from './ErrorMessage.module.css'

export function ErrorMessage({ onRetry }) {
  return (
    <div className={styles.error}>
      {/* Only the message is announced; the button is reached with Tab. */}
      <div role="alert">
        <p className={styles.title}>Couldn't load characters.</p>
        <p className={styles.text}>Something went wrong. Please try again later.</p>
      </div>
      {onRetry && (
        <button className={styles.retry} type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}
