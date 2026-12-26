function Filtres({ filtres, actif, onChanger }) {
  return (
    <div className="filtres" role="group" aria-label="Filtrer les tâches">
      {filtres.map(({ id, libelle }) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === actif}
          onClick={() => onChanger(id)}
        >
          {libelle}
        </button>
      ))}
    </div>
  )
}

export default Filtres
