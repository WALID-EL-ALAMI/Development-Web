function ListeCommentaires({ commentaires, supprimerCommentaire }) {
  if (commentaires.length === 0) {
    return <p className="text-sm opacity-60">Aucun commentaire pour le moment.</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {commentaires.map((commentaire) => (
        <li
          key={commentaire.id}
          className="flex items-start justify-between gap-4 bg-base-200 rounded-box p-4"
        >
          <div>
            <p className="font-semibold">{commentaire.auteur}</p>
            <p className="text-xs opacity-60 mb-2">{commentaire.date}</p>
            <p className="whitespace-pre-wrap">{commentaire.texte}</p>
          </div>
          <button
            className="btn btn-error btn-xs"
            onClick={() => supprimerCommentaire(commentaire.id)}
          >
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ListeCommentaires;
