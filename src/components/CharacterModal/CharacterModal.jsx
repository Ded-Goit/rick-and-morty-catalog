import { useEffect, useId, useRef } from 'react'
import { formatEpisodes, getDisplayName, getEpisodeCount, getText } from '../../utils/characterFields.js'
import { CharacterStatus } from '../CharacterStatus/CharacterStatus.jsx'
import styles from './CharacterModal.module.css'

export function CharacterModal({ character, onClose }) {
  const dialogRef = useRef(null)
  // Whether the current press started on the backdrop (see handleClick).
  const pressStartedOnBackdrop = useRef(false)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    // The check keeps StrictMode's second effect run from opening it twice.
    // No close() in cleanup: React removes the <dialog> from the DOM on unmount.
    if (dialog && !dialog.open) {
      // Measured while the page scrollbar is still shown; src/index.css pads the page by
      // this much while the dialog is open, so the layout does not shift.
      const root = document.documentElement
      root.style.setProperty('--scrollbar-width', `${window.innerWidth - root.clientWidth}px`)
      dialog.showModal()
    }
  }, [])

  const close = () => dialogRef.current?.close()

  // A press on the backdrop targets the <dialog> itself, and so does one on the dialog's
  // own 1px border; only a point outside the dialog's box counts as the backdrop.
  const isOnBackdrop = (event) => {
    const dialog = event.currentTarget
    if (event.target !== dialog) return false
    const rect = dialog.getBoundingClientRect()
    return (
      event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom
    )
  }

  const handlePointerDown = (event) => {
    pressStartedOnBackdrop.current = isOnBackdrop(event)
  }

  // Closes only when the press both started and ended on the backdrop, so selecting text
  // inside and releasing outside does not count. `detail` is the browser's count of
  // clicks in a row at the same spot: a double-click on a card opens the dialog with
  // its first click, and its second click (detail 2) lands on the backdrop. Only the
  // first click of a sequence closes the dialog, with no timer involved.
  const handleClick = (event) => {
    if (pressStartedOnBackdrop.current && isOnBackdrop(event) && event.detail <= 1) close()
    pressStartedOnBackdrop.current = false
  }

  const name = getDisplayName(character)
  const image = getText(character.image)
  const episodeCount = getEpisodeCount(character)

  const details = [
    ['Status', <CharacterStatus key="status" character={character} />],
    ['Species', getText(character.species)],
    ['Type', getText(character.type)],
    ['Gender', getText(character.gender)],
    ['Origin', getText(character.origin?.name)],
    ['Last known location', getText(character.location?.name)],
    ['Episodes', episodeCount === null ? null : formatEpisodes(episodeCount)],
  ].filter(([, value]) => value != null)

  return (
    // Escape fires "cancel" and then "close"; every way of closing ends in onClose.
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    >
      {/* Outside the scrolling .content, so it stays in place while the details scroll. */}
      <button type="button" className={styles.close} aria-label="Close" onClick={close}>
        <span aria-hidden="true">×</span>
      </button>
      <div className={styles.content}>
        {image && <img className={styles.image} src={image} alt={name} width="300" height="300" />}
        <div className={styles.body}>
          <h2 id={titleId} className={styles.name}>
            {name}
          </h2>
          <dl className={styles.details}>
            {details.map(([label, value]) => (
              <div key={label} className={styles.row}>
                <dt className={styles.label}>{label}</dt>
                <dd className={styles.value}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </dialog>
  )
}
