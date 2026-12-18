import { useState } from "react";

function ListeTaches({ taches, ajouterTache, supprimerTache }) {
  const [texte, setTexte] = useState("");

  const soumettre = (e) => {
    e.preventDefault();
    if (texte.trim() === "") return;
    ajouterTache(texte.trim());
    setTexte("");
  };

  return (
    <section className="max-w-4xl mx-auto w-full px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Ma To-Do List</h1>

      <form onSubmit={soumettre} className="flex items-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Nouvelle tâche"
          className="input input-ghost flex-1"
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>
      </form>

      <ul className="flex flex-col gap-4">
        {taches.map((tache) => (
          <li
            key={tache.id}
            className="flex items-center justify-between bg-base-100 rounded-box shadow-sm px-4 py-4"
          >
            <div>
              <p className="text-lg font-semibold">{tache.titre}</p>
              <p className="text-xs opacity-60">Ajoutée le {tache.date}</p>
            </div>
            <button
              className="btn btn-error btn-sm"
              onClick={() => supprimerTache(tache.id)}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ListeTaches;
