import { useState } from "react";
import Publication from "./composants/Publication.jsx";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div data-theme={theme} className="min-h-screen bg-base-200 p-4">
      <div className="max-w-2xl mx-auto flex flex-col gap-4">
        <div className="flex justify-end">
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "Mode sombre" : "Mode clair"}
          </button>
        </div>
        <Publication />
      </div>
    </div>
  );
}

export default App;
