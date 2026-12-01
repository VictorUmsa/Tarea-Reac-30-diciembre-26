import { useState } from 'react';
import '../estilo.css';

const slides = [
  {
    id: 1,
    titulo: 'Imagen 1',
    texto: 'Descripción de la primera imagen.',
    imagen: '/nav1.jpg',
  },
  {
    id: 2,
    titulo: 'Imagen 2',
    texto: 'Descripción de la segunda imagen.',
    imagen: '/nav2.jpg',
  },
  {
    id: 3,
    titulo: 'Imagen 3',
    texto: 'Descripción de la tercera imagen.',
    imagen: '/nav3.jpg',
  },
];

export default function CarruselNavidad() {
  const [indice, setIndice] = useState(0);

  const anterior = () => {
    setIndice((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const siguiente = () => {
    setIndice((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div id="carruselBootstrap" className="carousel slide border rounded shadow-sm overflow-hidden">
      <div className="carousel-indicators">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={i === indice ? 'active' : ''}
            aria-current={i === indice ? 'true' : 'false'}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndice(i)}
          />
        ))}
      </div>

      <div className="carousel-inner">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`carousel-item ${i === indice ? 'active' : ''}`}
          >
            <img
              src={slide.imagen}
              className="d-block w-100 img-carrusel-bs"
              alt={slide.titulo}
            />
            <div className="carousel-caption d-block bg-dark bg-opacity-50 rounded p-2">
              <h5 className="mb-1">{slide.titulo}</h5>
              <p className="mb-0 small">{slide.texto}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        onClick={anterior}
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Anterior</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        onClick={siguiente}
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Siguiente</span>
      </button>
    </div>
  );
}