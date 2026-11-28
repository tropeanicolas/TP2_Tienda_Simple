import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { productos } from '../data/productos';

function DetalleView() {
  const { id } = useParams();
  const producto = productos.find((p) => p.id === parseInt(id));

  if (!producto) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Instrumento no encontrado</h2>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '40px auto', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h2>{producto.nombre}</h2>
      <p style={{ fontSize: '1.6rem', color: '#e76f51', fontWeight: 'bold' }}>${producto.precio}</p>
      <p style={{ lineHeight: '1.6', fontSize: '1.1rem', color: '#626261ff' }}>{producto.descripcion}</p>
      <div style={{ marginTop: '30px' }}>
        <Link to="/" style={{ padding: '10px 16px', backgroundColor: '#2a9d8f', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}>
          ← Volver al catálogo
        </Link>
      </div>
    </div>
  );
}

export default DetalleView;