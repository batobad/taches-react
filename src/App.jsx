import { useEffect, useState } from 'react'
import Filtres from './components/Filtres.jsx'
import FormulaireTache from './components/FormulaireTache.jsx'
import ListeTaches from './components/ListeTaches.jsx'
import './App.css'

const CLE_STOCKAGE = 'taches'

const FILTRES = [
  {
    id: 'toutes',
    libelle: 'Toutes',
    messageVide: 'Aucune tâche pour le moment.',
    garder: () => true,
  },
  {
    id: 'a-faire',
    libelle: 'À faire',
    messageVide: 'Aucune tâche à faire.',
    garder: (tache) => !tache.terminee,
  },
  {
    id: 'terminees',
    libelle: 'Terminées',
    messageVide: 'Aucune tâche terminée.',
    garder: (tache) => tache.terminee,
  },
]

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
  const [filtreActif, setFiltreActif] = useState('toutes')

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
    // Une nouvelle tâche serait invisible dans « Terminées ».
    if (filtreActif === 'terminees') setFiltreActif('toutes')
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
  const filtre = FILTRES.find(({ id }) => id === filtreActif)
  const tachesVisibles = taches.filter(filtre.garder)
  const messageVide =
    taches.length === 0 ? FILTRES[0].messageVide : filtre.messageVide

  return (
    <main className="app">
      <h1>Mes tâches</h1>
      <FormulaireTache onAjouter={ajouterTache} />
      {taches.length > 0 && (
        <Filtres
          filtres={FILTRES}
          actif={filtreActif}
          onChanger={setFiltreActif}
        />
      )}
      <ListeTaches
        taches={tachesVisibles}
        messageVide={messageVide}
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
