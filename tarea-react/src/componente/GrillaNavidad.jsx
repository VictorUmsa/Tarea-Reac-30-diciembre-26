import '../estilo.css';

const imagenes = [
  {
    id: 1,
    titulo: 'Imagen 1',
    imagen: '/gri1.jpg',
  },
  {
    id: 2,
    titulo: 'Imagen 2',
    imagen: '/gri2.jpg',
  },
  {
    id: 3,
    titulo: 'Imagen 3',
    imagen: '/gri3.jpg',
  },
  {
    id: 4,
    titulo: 'Imagen 4',
    imagen: '/gri4.jpg',
  },
  {
    id: 5,
    titulo: 'Imagen 5',
    imagen: '/gri5.jpg',
  },
  {
    id: 6,
    titulo: 'Imagen 6',
    imagen: '/gri6.jpg',
  },
];

export default function GrillaNavidad() {
  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
      {imagenes.map((item) => (
        <div key={item.id} className="col">
          <div className="card h-100 shadow-sm overflow-hidden">
            <img
              src={item.imagen}
              alt={item.titulo}
              className="card-img-top img-grilla-bs"
            />
          </div>
        </div>
      ))}
    </div>
  );
}