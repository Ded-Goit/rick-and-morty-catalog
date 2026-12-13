import styles from './SearchBar.module.css'

// `ref` is passed to the <input> (React 19 accepts ref as a plain prop).
export function SearchBar({ value, onChange, ref }) {
  return (
    <form className={styles.form} role="search" onSubmit={(event) => event.preventDefault()}>
      <label className="sr-only" htmlFor="character-search">
        Search by name
      </label>
      <input
        ref={ref}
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
