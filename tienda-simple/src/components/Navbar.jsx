import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ padding: '20px 40px', backgroundColor: '#cf6c0fff', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', }}>
      <h1 style={{ margin: 0, fontSize: '1.5rem' }}>TIENDA SIMPLE Instrumentos Musicales</h1>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>Catálogo</Link>
    </nav>
  );
}

export default Navbar;