import React, { useEffect, useState } from "react";
import {
  listCarreras,
  eliminarCarrera,
  obtenerAlumnosPorCarrera,
  agregarAlumnoACarrera,
  quitarAlumnoDeCarrera,
  listAlumnos,
} from "../../services/CarreraService";
import CarreraComponent from "./CarreraComponent";
import './ListCarreraComponent.css';

const ListCarreraComponent = () => {
  const [carreras, setCarreras] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedCarrera, setSelectedCarrera] = useState(null);
  const [alumnosCarrera, setAlumnosCarrera] = useState([]);
  const [todosAlumnos, setTodosAlumnos] = useState([]);
  const [nuevoAlumnoId, setNuevoAlumnoId] = useState("");

  // === Cargar datos ===
  const fetchCarreras = () => {
    listCarreras()
      .then((response) => setCarreras(response.data))
      .catch((error) => console.error("Error al cargar carreras:", error));
  };

  const fetchAlumnos = () => {
    listAlumnos()
      .then((response) => setTodosAlumnos(response.data))
      .catch((error) => console.error("Error al cargar alumnos:", error));
  };

  useEffect(() => {
    fetchCarreras();
    fetchAlumnos();
  }, []);

  // === CRUD de carreras ===
  const handleDelete = (id) => {
    if (window.confirm("¿Deseas eliminar esta carrera?")) {
      eliminarCarrera(id)
        .then(() => {
          alert("Carrera eliminada correctamente");
          fetchCarreras();
        })
        .catch((error) => console.error("Error al eliminar:", error));
    }
  };

  // === Ver alumnos de una carrera ===
  const handleViewAlumnos = (carrera) => {
    setSelectedCarrera(carrera);
    obtenerAlumnosPorCarrera(carrera.idCarrera)
      .then((response) => setAlumnosCarrera(response.data))
      .catch((error) => console.error("Error al obtener alumnos:", error));
  };

  // === Agregar alumno a carrera ===
  const handleAddAlumno = () => {
    if (!nuevoAlumnoId) {
      alert("Selecciona un alumno para agregar");
      return;
    }

    agregarAlumnoACarrera(selectedCarrera.idCarrera, nuevoAlumnoId)
      .then(() => {
        alert("Alumno agregado correctamente");
        setNuevoAlumnoId("");
        handleViewAlumnos(selectedCarrera);
      })
      .catch((error) => {
        console.error("Error al agregar alumno:", error);
        alert("No se pudo agregar el alumno (posiblemente ya está asignado)");
      });
  };

  // === Quitar alumno de carrera ===
  const handleRemoveAlumno = (idAlumno) => {
    if (window.confirm("¿Deseas quitar este alumno de la carrera?")) {
      quitarAlumnoDeCarrera(selectedCarrera.idCarrera, idAlumno)
        .then(() => {
          alert("Alumno quitado correctamente");
          handleViewAlumnos(selectedCarrera);
        })
        .catch((error) => console.error("Error al quitar alumno:", error));
    }
  };

  return (
    <div className="carrera-shell">
      <div className="carrera-header">
        <div>
          <p className="eyebrow">Administración académica</p>
          <h1>Gestión de Carreras</h1>
          <p className="subtitle">Administra todas las carreras y asigna estudiantes</p>
        </div>
        <button
          onClick={() => {
            setSelectedId(null);
            setShowForm(true);
          }}
          className="btn btn-primary"
        >
          <i className='bx bx-plus'></i>
          Nueva Carrera
        </button>
      </div>

      {carreras.length === 0 ? (
        <div className="empty-state">
          <i className='bx bxs-briefcase'></i>
          <h3>No hay carreras registradas</h3>
          <p>Crea la primera carrera para comenzar</p>
        </div>
      ) : (
        <div className="carreras-grid">
          {carreras.map((carrera) => (
            <div key={carrera.idCarrera} className="carrera-card">
              <div className="card-header">
                <h3>{carrera.nombre}</h3>
                <span className="card-id">#{carrera.idCarrera}</span>
              </div>
              <div className="card-actions">
                <button
                  onClick={() => {
                    setSelectedId(carrera.idCarrera);
                    setShowForm(true);
                  }}
                  className="btn-icon edit"
                  title="Editar"
                >
                  <i className='bx bx-edit'></i>
                </button>
                <button
                  onClick={() => handleViewAlumnos(carrera)}
                  className="btn-icon view"
                  title="Ver alumnos"
                >
                  <i className='bx bx-user-plus'></i>
                </button>
                <button
                  onClick={() => handleDelete(carrera.idCarrera)}
                  className="btn-icon delete"
                  title="Eliminar"
                >
                  <i className='bx bx-trash'></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal del formulario */}
      {showForm && (
        <CarreraComponent
          idCarrera={selectedId}
          onClose={() => {
            setShowForm(false);
            setSelectedId(null);
          }}
          onSuccess={() => {
            fetchCarreras();
            setShowForm(false);
            setSelectedId(null);
          }}
        />
      )}

      {/* Modal de alumnos por carrera */}
      {selectedCarrera && (
        <div className="modal-overlay" onClick={() => {
          setSelectedCarrera(null);
          setAlumnosCarrera([]);
        }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Alumnos de {selectedCarrera.nombre}</h2>
              <button
                className="btn-close"
                onClick={() => {
                  setSelectedCarrera(null);
                  setAlumnosCarrera([]);
                }}
              >
                <i className='bx bx-x'></i>
              </button>
            </div>

            <div className="modal-body">
              {/* Agregar alumno */}
              <div className="add-alumno-section">
                <h3>Agregar estudiante</h3>
                <div className="add-alumno-row">
                  <select
                    className="select-alumno"
                    value={nuevoAlumnoId}
                    onChange={(e) => setNuevoAlumnoId(e.target.value)}
                  >
                    <option value="">Selecciona un estudiante...</option>
                    {todosAlumnos.map((alumno) => (
                      <option key={alumno.id} value={alumno.id}>
                        {alumno.nombreAlumno} {alumno.apellidosAlumno}
                      </option>
                    ))}
                  </select>
                  <button onClick={handleAddAlumno} className="btn btn-primary">
                    <i className='bx bx-plus'></i> Agregar
                  </button>
                </div>
              </div>

              {/* Lista de alumnos */}
              <div className="alumnos-list-section">
                <h3>Estudiantes matriculados</h3>
                {alumnosCarrera.length > 0 ? (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Nombre</th>
                          <th>Email</th>
                          <th>Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {alumnosCarrera.map((alumno) => (
                          <tr key={alumno.id}>
                            <td>{alumno.nombreAlumno} {alumno.apellidosAlumno}</td>
                            <td>{alumno.email}</td>
                            <td>
                              <button
                                onClick={() => handleRemoveAlumno(alumno.id)}
                                className="btn-icon-small delete"
                                title="Quitar"
                              >
                                <i className='bx bx-trash'></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="empty-list">
                    <i className='bx bxs-user'></i>
                    <p>No hay estudiantes en esta carrera</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListCarreraComponent;


