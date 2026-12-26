import Tache from './Tache.jsx'

function ListeTaches({ taches, onBasculer, onSupprimer }) {
  if (taches.length === 0) {
    return <p className="vide">Aucune tâche pour le moment.</p>
  }

  return (
    <ul className="liste">
      {taches.map((tache) => (
        <Tache
          key={tache.id}
          tache={tache}
          onBasculer={onBasculer}
          onSupprimer={onSupprimer}
        />
      ))}
    </ul>
  )
}

export default ListeTaches
