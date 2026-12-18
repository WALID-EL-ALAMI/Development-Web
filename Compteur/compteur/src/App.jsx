import { useState } from "react";
import Compteur from "./composants/Compteur.jsx";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-base-200 flex flex-col items-center justify-center gap-6 p-4"
    >
      <Compteur />
      <button
        className="btn btn-ghost btn-sm"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        {theme === "light" ? "Mode sombre" : "Mode clair"}
      </button>
    </div>
  );
}

export default App;
