import styles from './SearchBar.module.css'

export function SearchBar({ value, onChange }) {
  return (
    <form className={styles.form} role="search" onSubmit={(event) => event.preventDefault()}>
      <label className="sr-only" htmlFor="character-search">
        Search by name
      </label>
      <input
        id="character-search"
        className={styles.input}
        type="search"
        placeholder="Search characters by name…"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </form>
  )
}
