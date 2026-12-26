import Tache from './Tache.jsx'

function ListeTaches({ taches, onBasculer }) {
  if (taches.length === 0) {
    return <p className="vide">Aucune tâche pour le moment.</p>
  }

  return (
    <ul className="liste">
      {taches.map((tache) => (
        <Tache key={tache.id} tache={tache} onBasculer={onBasculer} />
      ))}
    </ul>
  )
}

export default ListeTaches
