import Tache from './Tache.jsx'

function ListeTaches({ taches, messageVide, onBasculer, onSupprimer }) {
  if (taches.length === 0) {
    return <p className="vide">{messageVide}</p>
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
