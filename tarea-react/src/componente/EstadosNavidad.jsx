import { useState } from 'react';

const estados = [
  {
    id: 'arbol',
    etiqueta: 'Árbol',
    titulo: 'El árbol navideño',
    texto: 'Simboliza la vida, la esperanza y la unión en el hogar durante las fiestas.'
  },
  {
    id: 'estrella',
    etiqueta: 'Estrella',
    titulo: 'La estrella de Belén',
    texto: 'Representa la luz, la guía y el camino hacia la paz en esta época.'
  },
  {
    id: 'regalos',
    etiqueta: 'Compartir',
    titulo: 'El espíritu de dar',
    texto: 'Expresa el afecto, la generosidad y el cariño hacia quienes nos rodean.'
  }
];

export default function EstadosNavidad() {
  const [activo, setActivo] = useState(estados[0].id);

  const actual = estados.find((item) => item.id === activo);

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="btn-group mb-3" role="group">
          {estados.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`btn btn-sm ${
                activo === item.id ? 'btn-danger' : 'btn-outline-danger'
              }`}
              onClick={() => setActivo(item.id)}
            >
              {item.etiqueta}
            </button>
          ))}
        </div>

        <h5 className="card-title">{actual.titulo}</h5>
        <p className="card-text mb-0">{actual.texto}</p>
      </div>
    </div>
  );
}