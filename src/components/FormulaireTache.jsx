import { useState } from 'react'

function FormulaireTache({ onAjouter }) {
  const [texte, setTexte] = useState('')

  function envoyer(evenement) {
    evenement.preventDefault()
    const texteNettoye = texte.trim()
    if (!texteNettoye) return
    onAjouter(texteNettoye)
    setTexte('')
  }

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <input
        type="text"
        value={texte}
        onChange={(evenement) => setTexte(evenement.target.value)}
        placeholder="Nouvelle tâche"
        aria-label="Nouvelle tâche"
      />
      <button type="submit">Ajouter</button>
    </form>
  )
}

export default FormulaireTache
