import { useState } from "react";

function FormulaireCommentaire({ ajouterCommentaire }) {
  const [auteur, setAuteur] = useState("");
  const [texte, setTexte] = useState("");

  const soumettre = (e) => {
    e.preventDefault();
    if (texte.trim() === "") return;
    ajouterCommentaire(auteur.trim() || "Anonyme", texte.trim());
    setTexte("");
  };

  return (
    <form onSubmit={soumettre} className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="Votre nom"
        className="input input-bordered"
        value={auteur}
        onChange={(e) => setAuteur(e.target.value)}
      />
      <textarea
        placeholder="Écrire un commentaire..."
        className="textarea textarea-bordered"
        rows="3"
        value={texte}
        onChange={(e) => setTexte(e.target.value)}
      ></textarea>
      <button type="submit" className="btn btn-primary self-end">
        Commenter
      </button>
    </form>
  );
}

export default FormulaireCommentaire;
