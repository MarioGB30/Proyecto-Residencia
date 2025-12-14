import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HeaderComponent from './components/Layout/HeaderComponent';
import FooterComponent from './components/Layout/FooterComponent';
import './App.css';

{/*Importaciones para las rutas de carreras */}
import CarreraComponent from './components/Carrera/CarreraComponent.jsx';
import ListCarreraComponent from './components/Carrera/ListCarreraComponent.jsx';
import AlumnosCarreraComponent from './components/Carrera/AlumnosCarreraComponent.jsx';
{/*Importaciones para las rutas de alumnos */}
import AlumnoComponent from './components/Alumno/AlumnoComponent.jsx';
import ListAlumnoComponent from './components/Alumno/ListAlumnoComponent.jsx';
import DetallesAlumnoComponent from './components/Alumno/DetallesAlumnoComponent.jsx';
import { AlumnoSolicitudesComponent } from './components/Alumno/AlumnoSolicitudesComponent.jsx';
{/*Importaciones para las rutas de empleados */}
import { EmpleadoComponent } from './components/Empleado/EmpleadoComponent.jsx';
import { ListEmpleadoComponent } from './components/Empleado/ListEmpleadoComponent.jsx';
import { EmpleadoDetalleComponent } from './components/Empleado/EmpleadoDetalleComponent.jsx';
{/*Importaciones para las rutas de puestos de comite */}
import { PuestoComiteComponent } from './components/PuestoComite/PuestoComiteComponent.jsx';
{/*Importaciones para las rutas de solicitudes */}
import { SolicitudComponent } from './components/Solicitud/SolicitudComponent.jsx';
import { ListSolicitudComponent } from './components/Solicitud/ListSolicitudComponent.jsx';
{/*Importaciones para las rutas de firmas */}
import { FirmaQRComponent } from './components/firmaQRComponent/FirmaQRComponent.jsx';
import { ListFirmaQRComponent } from './components/firmaQRComponent/ListFirmaQRComponent.jsx';
{/*Importaciones para las rutas de categorias de lineamientos */}
import { CategoriaLineamientoComponent } from './components/ManualLineamientos/CategoriaLineamientoComponent.jsx';
import { ListCategoriaLineamientoComponent } from './components/ManualLineamientos/ListCategoriaLineamientoComponent.jsx';
{/*Importaciones para las rutas de lineamientos */}
import { LineamientoComponent } from './components/ManualLineamientos/LineamientoComponent.jsx';
import { ListLineamientoComponent } from './components/ManualLineamientos/ListLineamientoComponent.jsx';
{/*Importaciones para las rutas de reuniones */}
import { ReunionComponent } from './components/Reunion/ReunionComponent.jsx';
import { ListReunionComponent } from './components/Reunion/ListReunionComponent.jsx';
{/*Importaciones para las rutas de libros */}
import { LibroComponent } from './components/Libro/LibroComponent.jsx';
import { ListLibroComponent } from './components/Libro/ListLibroComponent.jsx';
{/*Importaciones para las rutas de recomendaciones */}
import { RecomendacionComponent } from './components/Recomendacion/RecomendacionComponent.jsx';
//import { ListRecomendacionComponent } from './components/Recomendacion/ListRecomendacionComponent.jsx';
//import { RecomendacionComponent } from './components/Recomendacion/RecomendacionComponent.jsx';
import{ DictamenComponent } from './components/Dictamen/DictamenComponent.jsx';
import {DictamenDetalle} from './components/Dictamen/DictamenDetalle.jsx';
import HomePage from './components/Home/HomePage.jsx';



function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <HeaderComponent />
        <main className="main-content">
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />
            {/* Rutas para Carreras */}
            <Route path="/carreras" element={<ListCarreraComponent />} />
            <Route path="/carreras/formulario" element={<CarreraComponent />} />
            <Route path="/carreras/formulario/editar/:id" element={<CarreraComponent />} />
            <Route path="/carreras/:id/alumnos" element={<AlumnosCarreraComponent />} />

            {/* Rutas para Alumnos */}
            <Route path="/alumnos" element={<ListAlumnoComponent />} />
            <Route path="/alumnos/nuevo" element={<AlumnoComponent />} />
            <Route path="/alumnos/editar/:id" element={<AlumnoComponent />} />
            <Route path="/alumnos/:id" element={<DetallesAlumnoComponent />} />
            <Route path="/alumnos/:id/solicitudes" element={<AlumnoSolicitudesComponent />} />

            {/* Rutas para Empleados */}
            <Route path="/empleados" element={<ListEmpleadoComponent />} />
            <Route path="/empleados/nuevo" element={<EmpleadoComponent />} />
            <Route path="/empleados/editar/:id" element={<EmpleadoComponent />} />
            <Route path="/empleados/:id" element={<EmpleadoDetalleComponent />} />


            {/* Rutas para Puestos de Comité */}
            <Route path="/puestos-comite/nuevo" element={<PuestoComiteComponent />} />
            <Route path="/puestos-comite/editar/:id" element={<PuestoComiteComponent />} />
            
            {/* Rutas para Solicitudes */}
            <Route path="/solicitudes" element={<ListSolicitudComponent />} />
            <Route path="/solicitudes/nuevo" element={<SolicitudComponent />} />
            <Route path="/solicitudes/editar/:id" element={<SolicitudComponent />} />

            {/* Rutas para Firmas QR */}
            <Route path="/firmas" element={<ListFirmaQRComponent />} />
            <Route path="/firmas/nueva" element={<FirmaQRComponent />} />
            <Route path="/firmas/editar/:id" element={<FirmaQRComponent />} />

            {/* Rutas para Categorías de Lineamientos */}
            <Route path="/categorias-lineamientos" element={<ListCategoriaLineamientoComponent />} />
            <Route path="/categorias-lineamientos/nueva" element={<CategoriaLineamientoComponent />} />
            <Route path="/categorias-lineamientos/editar/:id" element={<CategoriaLineamientoComponent />} />

            {/* Rutas para Lineamientos */}
            <Route path="/lineamientos" element={<ListLineamientoComponent />} />
            <Route path="/lineamientos/nuevo" element={<LineamientoComponent />} />
            <Route path="/lineamientos/editar/:id" element={<LineamientoComponent />} />

            {/* Rutas para Reuniones */}
            <Route path="/reuniones" element={<ListReunionComponent />} />
            <Route path="/reuniones/nueva" element={<ReunionComponent />} />
            <Route path="/reuniones/editar/:id" element={<ReunionComponent />} />

            {/* Rutas para Libros */}
            <Route path="/libros" element={<ListLibroComponent />} />
            <Route path="/libros/nuevo" element={<LibroComponent />} />
            <Route path="/libros/editar/:id" element={<LibroComponent />} />

            {/*Rutas para Recomendaciones */}
            <Route path="/solicitudes/:id/recomendacion" element={<RecomendacionComponent />} />
            {/*}
        <Route path="/recomendaciones" element={<ListRecomendacionComponent />} />
        <Route path="/recomendaciones/nueva" element={<RecomendacionComponent />} />
        <Route path="/recomendaciones/editar/:id" element={<RecomendacionComponent />} />
        */}


            {/*Rutas para Dictamen */}
            <Route path="/dictamen/nuevo/:recomendacionId" element={<DictamenComponent />} />
            <Route path="/dictamen/ver/:recomendacionId" element={<DictamenDetalle />} />

          </Routes>
        </main>
        <FooterComponent />
      </div>
    </BrowserRouter >
  );
}

export default App;




/*
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
//import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CarreraComponent from './components/Carrera/CarreraComponent.jsx';
import ListCarreraComponent from './components/Carrera/ListCarreraComponent.jsx';




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/carreras" element={<ListCarreraComponent />} />
        <Route path="/carreras/formulario" element={<CarreraComponent />} />
        <Route path="/carreras/formulario/editar/:id" element={<CarreraComponent />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App;

/*
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
*/