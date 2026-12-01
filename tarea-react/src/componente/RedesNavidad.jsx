import { useState } from 'react';
import '../estilo.css';

const enlaces = [
  {
    id: 1,
    tema: 'Historia y origen de la Navidad',
    url: 'https://es.wikipedia.org/wiki/Navidad',
  },
  {
    id: 2,
    tema: 'Villancicos y música navideña',
    url: 'https://www.youtube.com/results?search_query=villancicos+navidenos',
  },
  {
    id: 3,
    tema: 'Decoración y árbol navideño',
    url: 'https://www.pinterest.com/search/pins/?q=decoracion+navidena',
  },
  {
    id: 4,
    tema: 'Tradiciones y significado',
    url: 'https://www.youtube.com/results?search_query=significado+de+la+navidad',
  },
];

export default function RedesNavidad() {
  const [copiado, setCopiado] = useState(null);

  const copiar = async (id, url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(id);
      setTimeout(() => setCopiado(null), 1600);
    } catch {
      setCopiado(null);
    }
  };

  return (
    <div className="caja-enlaces">
      <div className="caja-enlaces-titulo">
        Enlaces y recursos navideños
      </div>

      {enlaces.map((item) => (
        <div key={item.id} className="fila-enlace">
          <div className="info-enlace">
            <span className="tema-enlace">{item.tema}</span>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="url-enlace"
            >
              {item.url}
            </a>
          </div>

          <button
            type="button"
            className={`btn btn-sm aumentar ${
              copiado === item.id ? 'btn-success' : 'btn-outline-danger'
            }`}
            onClick={() => copiar(item.id, item.url)}
          >
            {copiado === item.id ? 'Copiado' : 'Copiar link'}
          </button>
        </div>
      ))}
    </div>
  );
}