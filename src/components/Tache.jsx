function Tache({ tache, onBasculer }) {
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
    </li>
  )
}

export default Tache
