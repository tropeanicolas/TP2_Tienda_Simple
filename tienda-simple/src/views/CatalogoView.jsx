import React, { useState, useEffect } from 'react';
import ProductoCard from '../components/ProductoCard';

function CatalogoView() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    fetch(`${baseUrl}/api/productos`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al conectar con la API');
        }
        return res.json();
      })
      .then((data) => {
        setProductos(data);
        setCargando(false);
      })
      .catch((err) => {
        console.error('Error al obtener productos:', err);
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Cargando productos...</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center', color: '#626261ff' }}>
      <h2>Catálogo de Instrumentos Musicales</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
        {productos.map((prod) => (
          <ProductoCard key={prod.id} producto={prod} />
        ))}
      </div>
    </div>
  );
}

export default CatalogoView;