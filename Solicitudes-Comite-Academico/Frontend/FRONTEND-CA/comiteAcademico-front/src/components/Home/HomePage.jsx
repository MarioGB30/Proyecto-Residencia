import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const modules = [
  { title: 'Carreras', description: 'Gestión y catálogo de carreras.', path: '/carreras' },
  { title: 'Alumnos', description: 'Registro, consulta y seguimiento de alumnos.', path: '/alumnos' },
  { title: 'Empleados', description: 'Administración del personal del comité.', path: '/empleados' },
  { title: 'Solicitudes', description: 'Control y seguimiento de solicitudes.', path: '/solicitudes' },
  { title: 'Lineamientos', description: 'Administración de lineamientos y categorías.', path: '/lineamientos' },
  { title: 'Reuniones', description: 'Programación y registro de reuniones.', path: '/reuniones' },
  { title: 'Libros', description: 'Gestión del acervo bibliográfico.', path: '/libros' },
  { title: 'Dictámenes', description: 'Creación y consulta de dictámenes.', path: '/dictamen/ver/1' },
];

const HomePage = () => {
  return (
    <section className="home-page">
      <div className="home-page__hero">
        <h1>Comité Académico</h1>
        <p>
          Bienvenido al panel principal. Selecciona un módulo para comenzar o navega mediante el menú
          superior.
        </p>
      </div>

      <div className="home-page__modules">
        {modules.map((module) => (
          <Link key={module.title} to={module.path} className="home-page__card">
            <h2>{module.title}</h2>
            <p>{module.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default HomePage;


