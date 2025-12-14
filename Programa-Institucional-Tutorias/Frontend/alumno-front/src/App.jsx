import { useState, useEffect } from 'react';
import AuthService from './services/AuthService';
//import './App.css';
import ListAlumnoComponent from './components/AlumnoComponent/ListAlumnoComponent.jsx';
{/*}
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent/FooterComponent.jsx';
*/}
import HeaderComponent from './components/Layout/HeaderComponent';
import FooterComponent from './components/Layout/FooterComponent';

import AlumnoComponent from './components/AlumnoComponent/AlumnoComponent.jsx';
import ListUserComponent from './components/UserComponent/ListUserComponent.jsx';
import UserComponent from './components/UserComponent/UserComponent.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { crearAlumno } from './services/AlumnoService';
import Saludo from './HolaMundo';
import ListMateriaComponent from './components/MateriaComponent/ListMateriaComponent.jsx';
import MateriaComponent from './components/MateriaComponent/MateriaComponent.jsx';
import MateriaDetallesComponent from './components/MateriaComponent/MateriaDetallesComponent.jsx';
//import MateriaComponent from './components/MateriaComponent';
//import AlumnoDetallesComponent from "./components/AlumnoDetallesComponent/AlumnoDetallesComponent";
import AlumnoDetallesComponent from './components/AlumnoComponent/AlumnoDetallesComponent.jsx';
import AlumnosMateria from './components/ListAlumnosEnMateria';
//import MateriaDetallesComponent from './components/MateriaDetallesComponent';

import ListMaestroComponent from './components/MaestroComponent/ListMaestroComponent.jsx';
import MaestroComponent from './components/MaestroComponent/MaestroComponent.jsx';
import MaestroDetallesComponent from './components/MaestroComponent/MaestroDetallesComponent.jsx';

import ListMaterialComponent from './components/MaterialComponent/ListMaterialComponent';
import MaterialComponenet from './components/MaterialComponent/MaterialComponent';
import ListResponsableComponent from './components/ResponsableComponent/ListResponsableComponent';
import ResponsableComponent from './components/ResponsableComponent/ResponsableComponent';
import EvidenciaComponent from './components/EvidenciaComponent/EvidenciaComponent';
import ListEvidenciaComponent from './components/EvidenciaComponent/ListEvidenciaComponent';
import ListActividadComponent from './components/ActividadComponent/ListActividadComponent';
import ListActividadTutorComponent from './components/ActividadComponent/ListActividadTutorComponent';
import ActividadRouterComponent from './components/ActividadComponent/ActividadRouterComponent';
import ActividadComponent from './components/ActividadComponent/ActividadComponent.jsx';

import ListEmpleadoComponent from './components/EmpleadoComponent/ListEmpleadoComponent';
import EmpleadoComponent from './components/EmpleadoComponent/EmpleadoComponent';

import ListPuestoComponent from './components/PuestoComponent/ListPuestoComponent';
import PuestoComponent from './components/PuestoComponent/PuestoComponent';

import DetallesActividadComponent from './components/ActividadComponent/DetallesActividadComponent';
import ListMaestrosTutoresComponent from './components/TutoriaComponent/ListMaestrosTutoresComponent';
import ListTutoradosComponent from './components/TutoriaComponent/ListTutoradosComponent';
import ProfileComponent from './components/ProfileComponent/ProfileComponent.jsx';
import CargoComponent from './components/CargoComponent/CargoComponent.jsx';
import ListCargoComponent from './components/CargoComponent/ListCargoComponent.jsx';

import EspecialidadComponent from './components/EspecialidadComponent/EspecialidadComponent.jsx';
import ListEspecialidadComponent from './components/EspecialidadComponent/ListEspecialidad.jsx';

import CarreraComponent from './components/CarreraComponent/CarreraComponent.jsx';
import ListCarreraComponent from './components/CarreraComponent/ListCarreraComponent.jsx';

import AulaHorarioComponent from './components/AulaHorario/AulaHorarioComponent.jsx';
import ListAulaHorarioComponent from './components/AulaHorario/ListAulaHorarioComponent.jsx';

import PeriodoComponent from './components/PeriodoComponent/PeriodoComponent.jsx';
import ListPeriodoComponent from './components/PeriodoComponent/ListPeriodoComponent.jsx';

import ReporteComponent from './components/Reporte/ReporteComponent.jsx';

import ListTutoradosTutor from './components/TutoriaComponent/ListTutoradosTutor.jsx';

import HomePage from './components/HomePage/HomePage';
import Login from './components/Auth/Login';
import ProtectedRoute from './components/ProtectedRoute';


function App() {

  const [isSidebarHidden, setIsSidebarHidden] = useState(false);

  // Function to toggle sidebar state
  const toggleSidebar = () => {
    setIsSidebarHidden(prev => !prev);
  };

  // Adjust sidebar based on window size (similar logic from original JS)
  useEffect(() => {
    // Si hay token en localStorage, configurar axios por defecto para peticiones
    const token = localStorage.getItem('authToken');
    if (token) {
      AuthService.setAuthToken(token);
    }

    const adjustSidebar = () => {
      if (window.innerWidth <= 768) { // Use 768px as breakpoint for auto-hide logic
        setIsSidebarHidden(true);
      } else {
        // Optional: uncomment below if you want it to re-open on wider screens
        // setIsSidebarHidden(false);
      }
    };

    // Initial check
    adjustSidebar();

    window.addEventListener('resize', adjustSidebar);

    // Cleanup listener on component unmount
    return () => window.removeEventListener('resize', adjustSidebar);
  }, []); // Empty dependency array means this runs once on mount and cleanup on unmount






  return (
    <>
      <BrowserRouter>

      <HeaderComponent isSidebarHidden={isSidebarHidden} toggleSidebar={toggleSidebar} />
      
      {/* 
      <div className={`content-wrapper ${isSidebarHidden ? 'hide-sidebar' : ''}`}>
      */}
        <Routes>

          <Route path='/login' element={<Login />} />

          <Route path='/users' element={<ProtectedRoute roles={["ADMIN"]}><ListUserComponent /></ProtectedRoute>} />
          <Route path='/users/formulario' element={<ProtectedRoute roles={["ADMIN"]}><UserComponent /></ProtectedRoute>} />
          <Route path='/users/formulario/editar/:id' element={<ProtectedRoute roles={["ADMIN"]}><UserComponent /></ProtectedRoute>} />
          <Route path='/mi-perfil' element={<ProtectedRoute><ProfileComponent /></ProtectedRoute>} />

          <Route path='/Maestros' element={<ProtectedRoute roles={["ADMIN"]}><ListMaestroComponent /></ProtectedRoute>} />
          <Route path='/maestros/formulario' element={<MaestroComponent />} />
          <Route path='/maestro/formulario/editar/:id' element={<MaestroComponent />} />
          <Route path="/maestro/detalles/:id" element={<MaestroDetallesComponent />} />
          
          <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
          
          <Route path='/alumnos' element={<ProtectedRoute roles={["ADMIN"]}><ListAlumnoComponent /></ProtectedRoute>} />
          <Route path='/alumnos/formulario' element={<ProtectedRoute roles={["ADMIN"]}><AlumnoComponent /></ProtectedRoute>} />
          <Route path='/alumnos/formulario/editar/:id' element={<ProtectedRoute roles={["ADMIN"]}><AlumnoComponent /></ProtectedRoute>} />
          <Route path="/alumnos/detalles/:id" element={<ProtectedRoute roles={["ADMIN"]}><AlumnoDetallesComponent /></ProtectedRoute>} />

          <Route path='/materias' element={<ProtectedRoute roles={["ADMIN"]}><ListMateriaComponent /></ProtectedRoute>} />
          <Route path='/materias/formulario' element={<ProtectedRoute roles={["ADMIN"]}><MateriaComponent/></ProtectedRoute>} />
          <Route path='/materias/formulario/editar/:id' element={<ProtectedRoute roles={["ADMIN"]}><MateriaComponent/></ProtectedRoute>} />
          <Route path="/materia/detalles/:id" element={<ProtectedRoute roles={["ADMIN"]}><MateriaDetallesComponent /></ProtectedRoute>} />

          
          <Route path="/materia/:materiaId/alumnos" element={<ProtectedRoute roles={["ADMIN"]}><AlumnosMateria /></ProtectedRoute>} />
          

          <Route path='/Materiales' element={<ProtectedRoute roles={["ADMIN"]}><ListMaterialComponent/></ProtectedRoute>} />
          <Route path='/Material/formulario' element={<ProtectedRoute roles={["ADMIN"]}><MaterialComponenet/></ProtectedRoute>} />
          <Route path='/Material/formulario/editar/:id' element={<ProtectedRoute roles={["ADMIN"]}><MaterialComponenet/></ProtectedRoute>} />

          <Route path='/Responsables' element={<ProtectedRoute roles={["ADMIN"]}><ListResponsableComponent/></ProtectedRoute>} />
          <Route path='/Responsable/formulario' element={<ProtectedRoute roles={["ADMIN"]}><ResponsableComponent/></ProtectedRoute>} />
          <Route path='/Responsable/formulario/editar/:id' element={<ProtectedRoute roles={["ADMIN"]}><ResponsableComponent/></ProtectedRoute>} />

          <Route path='/Evidencias' element={<ProtectedRoute roles={["ADMIN"]}><ListEvidenciaComponent/></ProtectedRoute>} />
          <Route path='/Evidencia/formulario' element={<ProtectedRoute roles={["ADMIN"]}><EvidenciaComponent/></ProtectedRoute>} />
          <Route path='/Evidencia/formulario/editar/:id' element={<ProtectedRoute roles={["ADMIN"]}><EvidenciaComponent/></ProtectedRoute>} />


          <Route path='/Actividades' element={<ActividadRouterComponent/>} />
          <Route path="/actividades/detalles/:id" element={<DetallesActividadComponent />} />
          <Route path='/Actividades/formulario' element={<ActividadComponent/>} />
          <Route path='/Actividades/formulario/editar/:id' element={<ActividadComponent/>} />

          <Route path='/empleados' element={<ProtectedRoute roles={["ADMIN"]}><ListEmpleadoComponent /></ProtectedRoute>} />
          <Route path='/empleados/formulario' element={<ProtectedRoute roles={["ADMIN"]}><EmpleadoComponent /></ProtectedRoute>} />
          <Route path='/empleados/formulario/editar/:id' element={<ProtectedRoute roles={["ADMIN"]}><EmpleadoComponent /></ProtectedRoute>} />

          <Route path='/puestos' element={<ProtectedRoute roles={["ADMIN"]}><ListPuestoComponent /></ProtectedRoute>} />
          <Route path='/puestos/formulario' element={<ProtectedRoute roles={["ADMIN"]}><PuestoComponent /></ProtectedRoute>} />
          <Route path='/puestos/formulario/editar/:id' element={<ProtectedRoute roles={["ADMIN"]}><PuestoComponent /></ProtectedRoute>} />
          
          {/*TUTORIA - Solo para tutores y coordinadores */}
          <Route path='/Maestros/Tutores' element={<ProtectedRoute roles={["ADMIN", "COORDINADOR"]}><ListMaestrosTutoresComponent/></ProtectedRoute>} />
          <Route path='/mis-tutorados' element={<ProtectedRoute roles={["TUTOR", "ROLE_TUTOR"]}><ListTutoradosComponent/></ProtectedRoute>} />

          {/* AULA HORARIOS - COORDINADOR */}
          <Route path="/aula-horarios" element={<ProtectedRoute roles={["ADMIN", "COORDINADOR"]}><ListAulaHorarioComponent /></ProtectedRoute>} />
          <Route path="/aula-horarios/nuevo" element={<ProtectedRoute roles={["ADMIN", "COORDINADOR"]}><AulaHorarioComponent /></ProtectedRoute>} />
          <Route path="/aula-horarios/editar/:id" element={<ProtectedRoute roles={["ADMIN", "COORDINADOR"]}><AulaHorarioComponent /></ProtectedRoute>} />

          <Route path="/cargos" element={<ProtectedRoute roles={["ADMIN"]}><ListCargoComponent /></ProtectedRoute>} />
          <Route path="/cargo/formulario" element={<ProtectedRoute roles={["ADMIN"]}><CargoComponent /></ProtectedRoute>} />
          <Route path="/cargo/formulario/editar/:id" element={<ProtectedRoute roles={["ADMIN"]}><CargoComponent /></ProtectedRoute>} />


          <Route path="/especialidades" element={<ProtectedRoute roles={["ADMIN"]}><ListEspecialidadComponent /></ProtectedRoute>} />
          <Route path="/especialidad/formulario" element={<ProtectedRoute roles={["ADMIN"]}><EspecialidadComponent /></ProtectedRoute>} />
          <Route path="/especialidad/formulario/editar/:id" element={<ProtectedRoute roles={["ADMIN"]}><EspecialidadComponent /></ProtectedRoute>} />

          <Route path="/carreras" element={<ProtectedRoute roles={["ADMIN"]}><ListCarreraComponent /></ProtectedRoute>} />
          <Route path="/carrera/formulario" element={<ProtectedRoute roles={["ADMIN"]}><CarreraComponent /></ProtectedRoute>} />
          <Route path="/carrera/formulario/editar/:id" element={<ProtectedRoute roles={["ADMIN"]}><CarreraComponent /></ProtectedRoute>} />

          <Route path="/periodos" element={<ProtectedRoute roles={["ADMIN"]}><ListPeriodoComponent /></ProtectedRoute>} />
          <Route path="/add-periodo" element={<ProtectedRoute roles={["ADMIN"]}><PeriodoComponent /></ProtectedRoute>} />
          <Route path="/edit-periodo/:id" element={<ProtectedRoute roles={["ADMIN"]}><PeriodoComponent /></ProtectedRoute>} />
          
          <Route path="/reporte" element={<ProtectedRoute roles={["ADMIN"]}><ReporteComponent /></ProtectedRoute>} />
          
          <Route path="/tutorias/tutor/:tutorId/tutorados" element={<ProtectedRoute roles={["TUTOR", "ROLE_TUTOR"]}><ListTutoradosTutor /></ProtectedRoute>} />

        </Routes>

        <FooterComponent />
        {/* </div> */}
      </BrowserRouter>

    </>
  );
}

export default App







/*
function App() {
  return (
    <>
      <BrowserRouter>

        <HeaderComponent />
        <Routes>


          <Route path="/" element={<Saludo></Saludo>} ></Route>

          <Route path='/alumnos' element={<ListAlumnoComponent></ListAlumnoComponent>} ></Route>

          <Route path='/alumnos' element={<ListAlumnoComponent></ListAlumnoComponent>} ></Route>

        </Routes>
        

        <main>
          <ListAlumnoComponent />
        </main>
        <FooterComponent />

      </BrowserRouter>

    </>
  );
}

export default App
*/