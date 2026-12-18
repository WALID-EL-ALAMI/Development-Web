import { useState } from "react";
import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import FormulaireCommentaire from "./FormulaireCommentaire.jsx";
import ListeCommentaires from "./ListeCommentaires.jsx";

function Publication() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [choix, setChoix] = useState(null);
  const [commentaires, setCommentaires] = useState([]);

  const aimer = () => {
    if (choix === "like") {
      setLikes(likes - 1);
      setChoix(null);
      return;
    }
    if (choix === "dislike") setDislikes(dislikes - 1);
    setLikes(likes + 1);
    setChoix("like");
  };

  const nePasAimer = () => {
    if (choix === "dislike") {
      setDislikes(dislikes - 1);
      setChoix(null);
      return;
    }
    if (choix === "like") setLikes(likes - 1);
    setDislikes(dislikes + 1);
    setChoix("dislike");
  };

  const ajouterCommentaire = (auteur, texte) => {
    const nouveau = {
      id: Date.now(),
      auteur,
      texte,
      date: new Date().toLocaleString("fr-FR"),
    };
    setCommentaires([nouveau, ...commentaires]);
  };

  const supprimerCommentaire = (id) => {
    setCommentaires(commentaires.filter((c) => c.id !== id));
  };

  return (
    <article className="card bg-base-100 shadow-xl">
      <div className="card-body gap-4">
        <h1 className="card-title text-2xl">Ma publication</h1>
        <p>
         Quel match vous a le plus marqué ? Dites-le-nous en commentaire.
        </p>

        <div className="flex gap-3">
          <button
            className={`btn gap-2 ${choix === "like" ? "btn-success" : "btn-outline"}`}
            onClick={aimer}
          >
            <FaThumbsUp />
            {likes}
          </button>
          <button
            className={`btn gap-2 ${choix === "dislike" ? "btn-error" : "btn-outline"}`}
            onClick={nePasAimer}
          >
            <FaThumbsDown />
            {dislikes}
          </button>
        </div>

        <div className="divider my-0"></div>

        <h2 className="text-lg font-semibold">
          Commentaires ({commentaires.length})
        </h2>
        <FormulaireCommentaire ajouterCommentaire={ajouterCommentaire} />
        <ListeCommentaires
          commentaires={commentaires}
          supprimerCommentaire={supprimerCommentaire}
        />
      </div>
    </article>
  );
}

export default Publication;
