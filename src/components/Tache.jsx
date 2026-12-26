function Tache({ tache, onBasculer, onSupprimer }) {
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
      <button
        type="button"
        className="supprimer"
        aria-label={`Supprimer ${tache.texte}`}
        onClick={() => onSupprimer(tache.id)}
      >
        Supprimer
      </button>
    </li>
  )
}

export default Tache
