import { FiMenu, FiSun, FiMoon, FiList } from "react-icons/fi";

function EnTete({ nombreTaches, themeSombre, basculerTheme, ouvrirMenu }) {
  return (
    <header className="navbar bg-base-100 shadow-sm px-4">
      <div className="flex-1 gap-4">
        <button className="btn btn-ghost btn-square" onClick={ouvrirMenu}>
          <FiMenu size={22} />
        </button>
        <span className="text-xl font-semibold">To-Do App</span>
      </div>

      <div className="flex-none flex items-center gap-2">
        <div className="indicator">
          <span className="indicator-item badge badge-primary badge-xs">
            {nombreTaches}
          </span>
          <button className="btn btn-ghost btn-circle">
            <FiList size={22} />
          </button>
        </div>

        <button className="btn btn-ghost btn-circle" onClick={basculerTheme}>
          {themeSombre ? <FiMoon size={22} /> : <FiSun size={22} />}
        </button>

        <div className="avatar">
          <div className="w-10 rounded-full bg-base-300 flex items-center justify-center">
            <span className="text-sm font-bold">WALID</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default EnTete;
