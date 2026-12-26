import { useEffect, useState } from 'react'
import FormulaireTache from './components/FormulaireTache.jsx'
import ListeTaches from './components/ListeTaches.jsx'
import './App.css'

const CLE_STOCKAGE = 'taches'

function chargerTaches() {
  try {
    const taches = JSON.parse(localStorage.getItem(CLE_STOCKAGE))
    return Array.isArray(taches) ? taches : []
  } catch {
    return []
  }
}

function App() {
  const [taches, setTaches] = useState(chargerTaches)

  useEffect(() => {
    try {
      localStorage.setItem(CLE_STOCKAGE, JSON.stringify(taches))
    } catch {
      // Stockage indisponible : l'application reste utilisable sans sauvegarde.
    }
  }, [taches])

  function ajouterTache(texte) {
    setTaches((precedentes) => {
      const id = Math.max(0, ...precedentes.map((tache) => tache.id)) + 1
      return [...precedentes, { id, texte, terminee: false }]
    })
  }

  function basculerTache(id) {
    setTaches((precedentes) =>
      precedentes.map((tache) =>
        tache.id === id ? { ...tache, terminee: !tache.terminee } : tache,
      ),
    )
  }

  function supprimerTache(id) {
    setTaches((precedentes) => precedentes.filter((tache) => tache.id !== id))
  }

  const restantes = taches.filter((tache) => !tache.terminee).length

  return (
    <main className="app">
      <h1>Mes tâches</h1>
      <FormulaireTache onAjouter={ajouterTache} />
      <ListeTaches
        taches={taches}
        onBasculer={basculerTache}
        onSupprimer={supprimerTache}
      />
      {taches.length > 0 && (
        <p className="compteur" role="status">
          {restantes === 0
            ? 'Tout est terminé !'
            : `${restantes} ${restantes > 1 ? 'tâches restantes' : 'tâche restante'}`}
        </p>
      )}
    </main>
  )
}

export default App
