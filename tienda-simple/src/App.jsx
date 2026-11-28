import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CatalogoView from './views/CatalogoView';
import DetalleView from './views/DetalleView';

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f4f6f8', minHeight: '100vh', margin: 0 }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<CatalogoView />} />
          <Route path="/producto/:id" element={<DetalleView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;