import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { obtenerAlumnosPorMateria, obtenerMateriaPorId, inscribirAlumnosEnMateria } from "../services/MateriaService";
import { listAlumnos } from "../services/AlumnoService";

const AlumnosMateria = () => {
  const { materiaId } = useParams();
  const [alumnos, setAlumnos] = useState([]);
  const [materia, setMateria] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [todosLosAlumnos, setTodosLosAlumnos] = useState([]);
  const [alumnosSeleccionados, setAlumnosSeleccionados] = useState([]);
  const [mensaje, setMensaje] = useState("");
  const [busqueda, setBusqueda] = useState(""); // Estado para la búsqueda

  const fetchData = async () => {
    try {
      const alumnosResponse = await obtenerAlumnosPorMateria(materiaId);
      setAlumnos(Array.isArray(alumnosResponse.data) ? alumnosResponse.data : []);

      const materiaResponse = await obtenerMateriaPorId(materiaId);
      setMateria(materiaResponse.data);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Error al cargar los datos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [materiaId]);

  const abrirModal = async () => {
    try {
      const response = await listAlumnos();
      const alumnosInscritosIds = alumnos.map(alumno => alumno.id);
      const alumnosNoInscritos = response.data.filter(alumno => !alumnosInscritosIds.includes(alumno.id));
      setTodosLosAlumnos(alumnosNoInscritos);
      setShowModal(true);
    } catch (err) {
      setError("Error al obtener la lista de alumnos");
    }
  };

  const cerrarModal = () => {
    setShowModal(false);
    setMensaje("");
    setAlumnosSeleccionados([]);
    setBusqueda(""); // Limpiar la búsqueda al cerrar el modal
  };

  const toggleSeleccionAlumno = (alumnoId) => {
    setAlumnosSeleccionados((prev) =>
      prev.includes(alumnoId)
        ? prev.filter((id) => id !== alumnoId)
        : [...prev, alumnoId]
    );
  };

  const inscribirAlumnos = async () => {
    if (alumnosSeleccionados.length === 0) {
      setMensaje("Debes seleccionar al menos un alumno.");
      return;
    }

    try {
      for (const alumnoId of alumnosSeleccionados) {
        const data = { alumnoId, materiaId };
        await inscribirAlumnosEnMateria(data);
      }

      setMensaje("Alumnos inscritos correctamente.");
      setAlumnosSeleccionados([]);
      await fetchData(); // Actualizar la lista de alumnos inscritos
      cerrarModal(); // Cerrar el modal después de la inscripción
    } catch (error) {
      setMensaje(error.response?.data || "Error al inscribir alumnos.");
    }
  };

  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value);
  };

  const alumnosFiltrados = todosLosAlumnos.filter(alumno =>
    alumno.numeroControl.includes(busqueda)
  );

  if (loading) return <p>Cargando información...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Alumnos inscritos en la materia: {materia?.nombreMateria}</h2>
      <button className="btn btn-primary" onClick={abrirModal}>
        Inscribir nuevo(s) alumno(s)
      </button>

      {alumnos.length === 0 ? (
        <p>No hay alumnos inscritos en esta materia.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Num. Control</th>
            </tr>
          </thead>
          <tbody>
            {alumnos.map((alumno) => (
              <tr key={alumno.id}>
                <td>{alumno.id}</td>
                <td>{alumno.nombreAlumno}</td>
                <td>{alumno.email}</td>
                <td>{alumno.numeroControl}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal de Inscripción */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Seleccionar Alumnos</h5>
                <button className="btn-close" onClick={cerrarModal}></button>
              </div>
              <div className="modal-body">
                {mensaje && <p className="alert alert-info">{mensaje}</p>}
                <input
                  type="text"
                  placeholder="Buscar por número de control"
                  value={busqueda}
                  onChange={handleBusquedaChange}
                  className="form-control mb-3" minLength={1} maxLength={8}
                />
                <ul className="list-group">
                  {alumnosFiltrados.map((alumno) => (
                    <li
                      key={alumno.id}
                      className={`list-group-item d-flex justify-content-between align-items-center ${
                        alumnosSeleccionados.includes(alumno.id) ? "active" : ""
                      }`}
                      onClick={() => toggleSeleccionAlumno(alumno.id)}
                      style={{ cursor: "pointer" }}
                    >
                      {alumno.numeroControl} - {alumno.nombreAlumno} {alumno.apellidoAlumno}
                      <input
                        type="checkbox"
                        checked={alumnosSeleccionados.includes(alumno.id)}
                        onChange={() => toggleSeleccionAlumno(alumno.id)}
                      />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={cerrarModal}>
                  Cerrar
                </button>
                <button className="btn btn-success" onClick={inscribirAlumnos}>
                  Confirmar inscripción
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlumnosMateria;


