import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

function Tache({ tache, onBasculer, onSupprimer }) {
  const [enConfirmation, setEnConfirmation] = useState(false)
  const boutonSupprimer = useRef(null)

  function annuler() {
    // Le bouton « Supprimer » doit être réaffiché avant de lui rendre le focus.
    flushSync(() => setEnConfirmation(false))
    boutonSupprimer.current.focus()
  }

  return (
    <li>
      <label className={tache.terminee ? 'tache terminee' : 'tache'}>
        <input
          type="checkbox"
          checked={tache.terminee}
          onChange={() => onBasculer(tache.id)}
        />
        <span>{tache.texte}</span>
      </label>
      {enConfirmation ? (
        <div
          className="confirmation"
          role="group"
          aria-label={`Supprimer ${tache.texte} ?`}
          onKeyDown={(evenement) => {
            if (evenement.key === 'Escape') annuler()
          }}
        >
          <button
            type="button"
            className="action confirmer"
            onClick={() => onSupprimer(tache.id)}
          >
            Confirmer
          </button>
          {/* À la place de « Supprimer » : un double-clic annule au lieu de supprimer. */}
          <button type="button" className="action" autoFocus onClick={annuler}>
            Annuler
          </button>
        </div>
      ) : (
        <button
          ref={boutonSupprimer}
          type="button"
          className="action supprimer"
          aria-label={`Supprimer ${tache.texte}`}
          onClick={() => setEnConfirmation(true)}
        >
          Supprimer
        </button>
      )}
    </li>
  )
}

export default Tache
