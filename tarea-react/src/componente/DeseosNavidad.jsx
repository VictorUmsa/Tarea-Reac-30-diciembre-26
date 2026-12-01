import { useState } from 'react';
import '../estilo.css';

const deseos = [
  'Que la paz y la unión llenen cada rincón de tu hogar en estas fiestas.',
  'Que el espíritu navideño traiga salud, alegría y nuevos comienzos.',
  'Que compartas momentos inolvidables junto a las personas que más quieres.'
];

export default function DeseosNavidad() {
  const [indiceDeseo, setIndiceDeseo] = useState(0);
  const [lucesEncendidas, setLucesEncendidas] = useState(true);
  const [destellos, setDestellos] = useState(0);

  const siguienteDeseo = () => {
    setIndiceDeseo((prev) => (prev + 1) % deseos.length);
    setDestellos((prev) => prev + 1);
  };

  return (
    <div
      className={`card border-0 shadow-lg tarjeta-deseos ${
        lucesEncendidas ? 'luces-activas' : 'luces-apagadas'
      }`}
    >
      <div className="card-body p-4 text-center">
        <div className="d-flex justify-content-center gap-2 mb-3">
          <span className="badge rounded-pill bg-danger px-3 py-2">
            Navidad
          </span>
          <span className="badge rounded-pill bg-success px-3 py-2">
            Destellos: {destellos}
          </span>
        </div>

        <h4 className="card-title fw-bold mb-3 titulo-deseos">
          Rincón de Buenos Deseos
        </h4>

        <p className="card-text fs-6 mb-4 texto-deseos">
          {deseos[indiceDeseo]}
        </p>

        <div className="d-flex flex-wrap justify-content-center gap-2">
          <button
            type="button"
            className="btn btn-danger aumentar"
            onClick={siguienteDeseo}
          >
            Cambiar deseo
          </button>

          <button
            type="button"
            className={`btn aumentar ${
              lucesEncendidas ? 'btn-success' : 'btn-outline-success'
            }`}
            onClick={() => setLucesEncendidas((prev) => !prev)}
          >
            {lucesEncendidas ? 'Apagar luces' : 'Encender luces'}
          </button>
        </div>
      </div>
    </div>
  );
}