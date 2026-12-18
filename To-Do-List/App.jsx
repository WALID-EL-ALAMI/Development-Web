import { useEffect, useState } from "react";
import EnTete from "./composants/EnTete.jsx";
import ListeTaches from "./composants/ListeTaches.jsx";
import MenuThemes from "./composants/MenuThemes.jsx";
import PiedDePage from "./composants/PiedDePage.jsx";

function lireTachesSauvegardees() {
  try {
    const donnees = localStorage.getItem("taches");
    return donnees ? JSON.parse(donnees) : [];
  } catch {
    return [];
  }
}

function App() {
  const [taches, setTaches] = useState(lireTachesSauvegardees);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("taches", JSON.stringify(taches));
  }, [taches]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const ajouterTache = (titre) => {
    const nouvelleTache = {
      id: Date.now(),
      titre,
      date: new Date().toLocaleDateString("fr-FR"),
    };
    setTaches([...taches, nouvelleTache]);
  };

  const supprimerTache = (id) => {
    setTaches(taches.filter((tache) => tache.id !== id));
  };

  const themesSombres = ["dark", "synthwave", "halloween", "forest", "black", "luxury", "dracula", "cyberpunk"];
  const themeSombre = themesSombres.includes(theme);

  const basculerTheme = () => {
    setTheme(themeSombre ? "light" : "dark");
  };

  return (
    <div className="drawer">
      <input id="menu-themes" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col min-h-screen bg-base-100">
        <EnTete
          nombreTaches={taches.length}
          themeSombre={themeSombre}
          basculerTheme={basculerTheme}
          ouvrirMenu={() => document.getElementById("menu-themes").click()}
        />

        <main className="flex-1">
          <ListeTaches
            taches={taches}
            ajouterTache={ajouterTache}
            supprimerTache={supprimerTache}
          />
        </main>

        <PiedDePage />
      </div>

      <div className="drawer-side z-20">
        <label htmlFor="menu-themes" className="drawer-overlay"></label>
        <MenuThemes themeActuel={theme} choisirTheme={setTheme} />
      </div>
    </div>
  );
}

export default App;
