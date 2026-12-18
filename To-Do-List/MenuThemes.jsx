const themes = [
  "light",
  "dark",
  "cupcake",
  "bumblebee",
  "emerald",
  "corporate",
  "synthwave",
  "retro",
  "cyberpunk",
  "valentine",
  "halloween",
  "garden",
  "forest",
  "aqua",
  "lofi",
  "pastel",
  "fantasy",
  "wireframe",
  "black",
  "luxury",
  "dracula",
];

function MenuThemes({ themeActuel, choisirTheme }) {
  return (
    <aside className="w-72 min-h-full bg-base-100 p-4">
      <h2 className="text-2xl font-bold mb-6">Thèmes</h2>
      <ul className="menu w-full gap-1 p-0">
        {themes.map((theme) => (
          <li key={theme}>
            <button
              className={themeActuel === theme ? "active" : ""}
              onClick={() => choisirTheme(theme)}
            >
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default MenuThemes;
