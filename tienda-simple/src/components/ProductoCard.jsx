import React from 'react';
import { Link } from 'react-router-dom';

function ProductoCard({ producto }) {
  return (
    <div style={styles.card}>
      <h3>{producto.nombre}</h3>
      <p style={styles.precio}>${producto.precio}</p>
      <p>{producto.descripcion}</p>
      <Link to={`/producto/${producto.id}`} style={styles.boton}>
        Ver detalle
      </Link>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    margin: '10px',
    width: '260px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    color: '#626261ff',
    backgroundColor: '#fff'
  },
  precio: {
    fontWeight: 'bold',
    color: '#e76f51',
    fontSize: '1.2rem'
  },
  boton: {
    display: 'inline-block',
    marginTop: '10px',
    padding: '8px 12px',
    backgroundColor: '#cf6c0fff',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px'
  }
};

export default ProductoCard;