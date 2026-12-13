import styles from './ThemeToggle.module.css'

export function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'

  return (
    <button type="button" role="switch" aria-checked={isDark} className={styles.toggle} onClick={onToggle}>
      <span className={styles.label}>Dark mode</span>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
    </button>
  )
}
