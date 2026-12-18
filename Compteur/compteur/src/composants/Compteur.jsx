import { useState } from "react";

function Compteur() {
  const [valeur, setValeur] = useState(0);
  const [pas, setPas] = useState(1);

  const incrementer = () => setValeur(valeur + pas);
  const decrementer = () => setValeur(valeur - pas);
  const reinitialiser = () => setValeur(0);

  let couleur = "text-base-content";
  if (valeur > 0) couleur = "text-success";
  if (valeur < 0) couleur = "text-error";

  return (
    <div className="card bg-base-100 shadow-xl w-full max-w-md">
      <div className="card-body items-center text-center gap-6">
        <h1 className="card-title text-3xl">Compteur</h1>

        <p className={`text-7xl font-bold ${couleur}`}>{valeur}</p>

        <div className="flex gap-3">
          <button className="btn btn-error btn-lg" onClick={decrementer}>
            − {pas}
          </button>
          <button className="btn btn-success btn-lg" onClick={incrementer}>
            + {pas}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="pas" className="text-sm">
            Pas :
          </label>
          <input
            id="pas"
            type="number"
            min="1"
            className="input input-bordered input-sm w-20"
            value={pas}
            onChange={(e) => setPas(Math.max(1, Number(e.target.value) || 1))}
          />
        </div>

        <button className="btn btn-outline btn-sm" onClick={reinitialiser}>
          Réinitialiser
        </button>
      </div>
    </div>
  );
}

export default Compteur;
