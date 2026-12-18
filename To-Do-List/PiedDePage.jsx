import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

function PiedDePage() {
  return (
    <footer className="bg-base-200 text-base-content mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6 py-10">
        <div>
          <h3 className="text-2xl font-bold mb-3">To-Do App</h3>
          <p className="text-sm">Gérez vos tâches efficacement avec style et simplicité.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Liens Utiles</h4>
          <ul className="flex flex-col gap-2 text-sm">
            <li><a className="link link-hover">Accueil</a></li>
            <li><a className="link link-hover">À propos</a></li>
            <li><a className="link link-hover">Contact</a></li>
            <li><a className="link link-hover">Politique de confidentialité</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Ressources</h4>
          <ul className="flex flex-col gap-2 text-sm">
            <li><a className="link link-hover">Documentation</a></li>
            <li><a className="link link-hover">FAQ</a></li>
            <li><a className="link link-hover">Blog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Suivez-nous</h4>
          <div className="flex gap-4 text-2xl mb-3">
            <FaGithub />
            <FaTwitter />
            <FaLinkedin />
          </div>
          <p className="text-sm">© 2026 To-Do App. Tous droits réservés.</p>
        </div>
      </div>

      <div className="text-center text-sm pb-6">
        <p>© 2026 To-Do App. Tous droits réservés.</p>
        <p>Réalisé par WALID EL ALAMI</p>
      </div>
    </footer>
  );
}

export default PiedDePage;
