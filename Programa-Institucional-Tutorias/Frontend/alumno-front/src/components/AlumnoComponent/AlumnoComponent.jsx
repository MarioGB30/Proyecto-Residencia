import React, { useEffect, useState } from "react";
import {
  crearAlumno,
  obtenerAlumnoPorId,
  actualizarAlumno,
} from "../../services/AlumnoService";
import { listCarreras } from "../../services/CarreraService";
import { useNavigate, useParams } from "react-router-dom";
import "./AlumnoComponent.css";

export const AlumnoComponent = () => {
  const { id } = useParams();
  const esEdicion = Boolean(id);
  const navegar = useNavigate();

  const [nombreAlumno, setNombreAlumno] = useState("");
  const [apellidosAlumno, setApellidoAlumno] = useState("");
  const [email, setEmail] = useState("");
  const [semestre, setSemestre] = useState(1);
  const [numeroControl, setNumeroControl] = useState("");
  const [idCarrera, setIdCarrera] = useState("");
  const [sexo, setSexo] = useState(""); // 👈 Nuevo campo

  const [carreras, setCarreras] = useState([]);
  const [errors, setErrors] = useState({
    nombreAlumno: "",
    apellidosAlumno: "",
    email: "",
    semestre: "",
    numeroControl: "",
    idCarrera: "",
    sexo: "", // 👈 Validación nueva
  });

  // === Cargar carreras al inicio ===
  useEffect(() => {
    listCarreras()
      .then((response) => setCarreras(response.data))
      .catch((error) =>
        console.error("Error al cargar las carreras:", error)
      );
  }, []);

  // === Cargar datos del alumno si es edición ===
  useEffect(() => {
    if (esEdicion && id) {
      obtenerAlumnoPorId(id)
        .then((response) => {
          const alumno = response.data;
          setNombreAlumno(alumno.nombreAlumno || "");
          setApellidoAlumno(alumno.apellidosAlumno || "");
          setEmail(alumno.email || "");
          setSemestre(Number(alumno.semestre) || 1);
          setNumeroControl(alumno.numeroControl || "");
          setIdCarrera(alumno.idCarrera || "");
          setSexo(alumno.sexo || ""); // 👈 Carga de sexo
        })
        .catch((error) => console.error("Error obteniendo alumno:", error));
    } else {
      setNombreAlumno("");
      setApellidoAlumno("");
      setEmail("");
      setSemestre(1);
      setNumeroControl("");
      setIdCarrera("");
      setSexo("");
      setErrors({
        nombreAlumno: "",
        apellidosAlumno: "",
        email: "",
        semestre: "",
        numeroControl: "",
        idCarrera: "",
        sexo: "",
      });
    }
  }, [id, esEdicion]);

  // === Validaciones ===
  function validaForm() {
    let valid = true;
    const errorsCopy = {
      nombreAlumno: "",
      apellidosAlumno: "",
      email: "",
      semestre: "",
      numeroControl: "",
      idCarrera: "",
      sexo: "",
    };

    if (!nombreAlumno.trim()) {
      errorsCopy.nombreAlumno = "El nombre es requerido";
      valid = false;
    }
    if (!apellidosAlumno.trim()) {
      errorsCopy.apellidosAlumno = "Los apellidos son requeridos";
      valid = false;
    }
    if (!email.trim()) {
      errorsCopy.email = "El email es requerido";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errorsCopy.email = "El formato del email no es válido";
      valid = false;
    }
    if (!String(semestre).trim() || isNaN(semestre) || semestre < 1) {
      errorsCopy.semestre = "El semestre debe ser un número válido (mínimo 1)";
      valid = false;
    }
    if (!numeroControl.trim()) {
      errorsCopy.numeroControl = "El número de control es requerido";
      valid = false;
    } else if (!/^\d{8}$/.test(numeroControl)) {
      errorsCopy.numeroControl = "Debe contener exactamente 8 dígitos numéricos";
      valid = false;
    }
    if (!idCarrera) {
      errorsCopy.idCarrera = "Debes seleccionar una carrera";
      valid = false;
    }
    if (!sexo) {
      errorsCopy.sexo = "Debes seleccionar el sexo";
      valid = false;
    }

    setErrors(errorsCopy);
    return valid;
  }

  // === Guardar alumno ===
  function saveAlumno(e) {
    e.preventDefault();
    if (!validaForm()) return;

    const alumno = {
      nombreAlumno,
      apellidosAlumno,
      email,
      semestre: Number(semestre),
      numeroControl,
      idCarrera: Number(idCarrera),
      sexo, // 👈 Envío del campo
    };

    const accionPromise = esEdicion
      ? actualizarAlumno(id, alumno)
      : crearAlumno(alumno);

    accionPromise
      .then(() => {
        alert(
          `Alumno ${esEdicion ? "actualizado" : "creado"} correctamente`
        );
        navegar("/alumnos");
      })
      .catch((error) => {
        console.error(
          `Error ${esEdicion ? "actualizando" : "creando"} alumno:`,
          error
        );
        alert(`Error al ${esEdicion ? "actualizar" : "crear"} el alumno.`);
      });
  }

  function handleCancel() {
    navegar("/alumnos");
  }

  // === Render ===
  return (
    <div className="alumno-form-container">
      <div className="form-card">
        <h2 className="form-title">
          <i
            className={`bx ${
              esEdicion ? "bxs-edit-alt" : "bxs-user-plus"
            }`}
          ></i>
          {esEdicion ? "Modificar Alumno" : "Agregar Nuevo Alumno"}
        </h2>

        <form onSubmit={saveAlumno}>
          {/* Nombre */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-user"></i> Nombre(s)
            </label>
            <input
              type="text"
              className={`form-input ${
                errors.nombreAlumno ? "input-error" : ""
              }`}
              value={nombreAlumno}
              onChange={(e) => setNombreAlumno(e.target.value)}
              placeholder="Ingresa el nombre del alumno"
            />
            {errors.nombreAlumno && (
              <div className="error-message">{errors.nombreAlumno}</div>
            )}
          </div>

          {/* Apellidos */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-user-detail"></i> Apellidos
            </label>
            <input
              type="text"
              className={`form-input ${
                errors.apellidosAlumno ? "input-error" : ""
              }`}
              value={apellidosAlumno}
              onChange={(e) => setApellidoAlumno(e.target.value)}
              placeholder="Ingresa los apellidos"
            />
            {errors.apellidosAlumno && (
              <div className="error-message">{errors.apellidosAlumno}</div>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-envelope"></i> Correo Electrónico
            </label>
            <input
              type="email"
              className={`form-input ${errors.email ? "input-error" : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@dominio.com"
            />
            {errors.email && (
              <div className="error-message">{errors.email}</div>
            )}
          </div>

          {/* Sexo (nuevo select) */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-user-pin"></i> Sexo
            </label>
            <select
              className={`form-input ${errors.sexo ? "input-error" : ""}`}
              value={sexo}
              onChange={(e) => setSexo(e.target.value)}
            >
              <option value="">-- Selecciona sexo --</option>
              <option value="MASCULINO">Masculino</option>
              <option value="FEMENINO">Femenino</option>
            </select>
            {errors.sexo && (
              <div className="error-message">{errors.sexo}</div>
            )}
          </div>

          {/* Semestre */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-graduation"></i> Semestre
            </label>
            <input
              type="number"
              min={1}
              className={`form-input ${errors.semestre ? "input-error" : ""}`}
              value={semestre}
              onChange={(e) =>
                setSemestre(e.target.value ? Number(e.target.value) : "")
              }
              placeholder="Ej: 1"
            />
            {errors.semestre && (
              <div className="error-message">{errors.semestre}</div>
            )}
          </div>

          {/* Número de Control */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-id-card"></i> Número de Control
            </label>
            <input
              type="text"
              maxLength={8}
              className={`form-input ${
                errors.numeroControl ? "input-error" : ""
              }`}
              value={numeroControl}
              onChange={(e) =>
                setNumeroControl(e.target.value.replace(/\D/g, ""))
              }
              placeholder="8 dígitos numéricos"
            />
            {errors.numeroControl && (
              <div className="error-message">{errors.numeroControl}</div>
            )}
          </div>

          {/* Carrera */}
          <div className="form-group">
            <label className="form-label">
              <i className="bx bxs-school"></i> Carrera
            </label>
            <select
              className={`form-input ${errors.idCarrera ? "input-error" : ""}`}
              value={idCarrera}
              onChange={(e) => setIdCarrera(e.target.value)}
            >
              <option value="">-- Selecciona una carrera --</option>
              {carreras.map((c) => (
                <option key={c.idCarrera} value={c.idCarrera}>
                  {c.nombre}
                </option>
              ))}
            </select>
            {errors.idCarrera && (
              <div className="error-message">{errors.idCarrera}</div>
            )}
          </div>

          {/* Botones */}
          <div className="form-actions">
            <button
              type="button"
              className="form-btn btn-cancel"
              onClick={handleCancel}
            >
              <i className="bx bx-x"></i> Cancelar
            </button>
            <button type="submit" className="form-btn btn-submit">
              <i
                className={`bx ${
                  esEdicion ? "bx-save" : "bx-plus-circle"
                }`}
              ></i>
              {esEdicion ? "Actualizar Alumno" : "Guardar Alumno"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AlumnoComponent;



