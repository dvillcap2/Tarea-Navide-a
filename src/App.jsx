import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';

// Componente propio tipo CARD (usado 2 veces en Inicio)
function CardNavidad({ titulo, texto, imagen }) {
  return (
    <div className="card mb-3 shadow-sm">
      <img src={imagen} className="card-img-top" alt={titulo} style={{ height: '200px', objectFit: 'cover' }} />
      <div className="card-body">
        <h5 className="card-title text-danger">{titulo}</h5>
        <p className="card-text">{texto}</p>
      </div>
    </div>
  );
}

// Página 1: Bienvenida + 2 Cards propias
function Inicio() {
  return (
    <div>
      <h2 className="mb-3">🎄 ¡Feliz Navidad y Próspero Año Nuevo!</h2>
      <p>Bienvenido a nuestro portal navideño creado en React.</p>
      <div className="row">
        <div className="col-md-6">
          <CardNavidad 
            titulo="Espíritu Navideño" 
            texto="Comparte momentos inolvidables junto a tu familia y seres queridos."
            imagen="https://unsplash.com"
          />
        </div>
        <div className="col-md-6">
          <CardNavidad 
            titulo="Regalos y Sorpresas" 
            texto="Prepara los mejores detalles para iluminar esta Nochebuena."
            imagen="https://unsplash.com"
          />
        </div>
      </div>
    </div>
  );
}

// Página 2: Carrusel con Bootstrap
function Carrusel() {
  return (
    <div>
      <h2 className="mb-3">🎅 Postales Navideñas</h2>
      <div id="carruselNavidad" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner rounded">
          <div className="carousel-item active">
            <img src="https://unsplash.com" className="d-block w-100" style={{ height: '350px', objectFit: 'cover' }} alt="Navidad 1" />
          </div>
          <div className="carousel-item">
            <img src="https://unsplash.com" className="d-block w-100" style={{ height: '350px', objectFit: 'cover' }} alt="Navidad 2" />
          </div>
          <div className="carousel-item">
            <img src="https://unsplash.com" className="d-block w-100" style={{ height: '350px', objectFit: 'cover' }} alt="Navidad 3" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carruselNavidad" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carruselNavidad" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
}

// Página 3: Grilla de 6 imágenes
function Galeria() {
  const fotos = [
    "https://unsplash.com",
    "https://unsplash.com",
    "https://unsplash.com",
    "https://unsplash.com",
    "https://unsplash.com",
    "https://unsplash.com"
  ];
  return (
    <div>
      <h2 className="mb-3">📸 Galería de 6 Imágenes</h2>
      <div className="row g-3">
        {fotos.map((url, index) => (
          <div className="col-md-4" key={index}>
            <img src={url} className="img-fluid rounded shadow-sm" style={{ height: '160px', width: '100%', objectFit: 'cover' }} alt={`Navidad ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

// Página 4: Componente propio con Estados (useState)
function DeseosEstado() {
  const [regalos, setRegalos] = useState(0);
  const [deseo, setDeseo] = useState("");

  return (
    <div>
      <h2 className="mb-3">🎁 Contador de Regalos y Deseos</h2>
      <div className="p-3 border rounded bg-light mb-3">
        <h4>Regalos envueltos: <span className="badge bg-success">{regalos}</span></h4>
        <button className="btn btn-danger me-2" onClick={() => setRegalos(regalos + 1)}>+ Agregar Regalo</button>
        <button className="btn btn-secondary" onClick={() => setRegalos(0)}>Reiniciar</button>
      </div>
      <div className="p-3 border rounded bg-light">
        <label className="form-label">Escribe tu deseo navideño:</label>
        <input type="text" className="form-control mb-2" value={deseo} onChange={(e) => setDeseo(e.target.value)} placeholder="Ej. Paz y salud..." />
        <p className="fw-bold text-success">Tu deseo actual: {deseo || "Aún no escribiste nada"}</p>
      </div>
    </div>
  );
}

// Página 5: Libre (Carta a Santa)
function Libre() {
  return (
    <div>
      <h2 className="mb-3">✉️ Carta a Santa Claus</h2>
      <div className="alert alert-success">
        <h4>Querido Santa:</h4>
        <p>Este año me porté muy bien, aprendí a programar en React y subí mi proyecto a Vercel. ¡Feliz Navidad a todos!</p>
      </div>
    </div>
  );
}

// ESTRUCTURA GENERAL DEL SITIO
export default function App() {
  return (
    <div className="container my-3 border rounded shadow">
      {/* 1. Sección de títulos */}
      <header className="row bg-danger text-white text-center py-3 rounded-top">
        <div className="col">
          <h1>❄️ MUNDO NAVIDEÑO EN REACT ❄️</h1>
        </div>
      </header>

      {/* 2. Sección del menú */}
      <nav className="row bg-success py-2">
        <div className="col d-flex justify-content-center gap-3 flex-wrap">
          <Link className="btn btn-light btn-sm fw-bold" to="/">1. Inicio</Link>
          <Link className="btn btn-light btn-sm fw-bold" to="/carrusel">2. Carrusel</Link>
          <Link className="btn btn-light btn-sm fw-bold" to="/galeria">3. Galería</Link>
          <Link className="btn btn-light btn-sm fw-bold" to="/estados">4. Regalos (Estados)</Link>
          <Link className="btn btn-light btn-sm fw-bold" to="/libre">5. Carta a Santa</Link>
        </div>
      </nav>

      {/* 3. Sección de Contenido + Sección de Redes Sociales */}
      <div className="row" style={{ minHeight: '400px' }}>
        <main className="col-md-9 p-4 border-end">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/carrusel" element={<Carrusel />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/estados" element={<DeseosEstado />} />
            <Route path="/libre" element={<Libre />} />
          </Routes>
        </main>

        <aside className="col-md-3 p-4 bg-light text-center">
          <h5 className="text-danger mb-3">Redes Sociales</h5>
          <p className="small">Síguenos para más espíritu navideño:</p>
          <div className="d-grid gap-2">
            <a href="https://facebook.com" target="_blank" className="btn btn-primary btn-sm">Facebook</a>
            <a href="https://instagram.com" target="_blank" className="btn btn-danger btn-sm">Instagram</a>
            <a href="https://youtube.com" target="_blank" className="btn btn-dark btn-sm">YouTube</a>
          </div>
        </aside>
      </div>

      {/* 4. Sección de Footer con tu nombre completo */}
      <footer className="row bg-dark text-white text-center py-3 rounded-bottom">
        <div className="col">
          <p className="mb-0">Desarrollado por: <strong>Dilan Villca Prado</strong> - 2026</p>
        </div>
      </footer>
    </div>
  );
}
