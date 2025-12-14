import React, { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useParams } from "react-router-dom";
import { 
    obtenerActividades, 
    obtenerAlumnos,
    crearActividadAlumno, 
    obtenerActividadAlumnoPorId, 
    actualizarActividadAlumno 
} from "../../services/ActividadAlumnoService";

export const ActividadAlumnoComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    const [formData, setFormData] = useState({
        alumnoId: '',
        actividadId: '',
        numeroSemana: ''
    });

    const [actividades, setActividades] = useState([]);
    const [alumnos, setAlumnos] = useState([]);

    const [errors, setErrors] = useState({
        alumnoId: '',
        actividadId: '',
        numeroSemana: ''
    });

    useEffect(() => {
        // Cargar actividades y alumnos
        obtenerActividades().then(response => setActividades(response.data));
        obtenerAlumnos().then(response => setAlumnos(response.data));
        
        // Si es edición, cargar los datos de la actividad alumno
        if (esEdicion) {
            obtenerActividadAlumnoPorId(id)
                .then(response => {
                    const actividadAlumno = response.data;
                    setFormData({
                        alumnoId: actividadAlumno.alumnoId,
                        actividadId: actividadAlumno.actividadId,
                        numeroSemana: actividadAlumno.numeroSemana
                    });
                })
                .catch(error => console.error("Error obteniendo actividad alumno:", error));
        }
    }, [id, esEdicion]);

    function validaForm() {
        let valid = true;
        const errorsCopy = { ...errors };

        errorsCopy.alumnoId = formData.alumnoId ? '' : 'Seleccione un alumno';
        errorsCopy.actividadId = formData.actividadId ? '' : 'Seleccione una actividad';
        errorsCopy.numeroSemana = formData.numeroSemana 
            ? (formData.numeroSemana >= 1 && formData.numeroSemana <= 52 
                ? '' 
                : 'El número de semana debe estar entre 1 y 52')
            : 'El número de semana es requerido';

        valid = !Object.values(errorsCopy).some(x => x !== '');

        setErrors(errorsCopy);
        return valid;
    }

    function saveActividadAlumno(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const actividadAlumno = { 
            ...formData,
            fecha: new Date().toISOString().split('T')[0] // Fecha actual en formato YYYY-MM-DD
        };

        if (esEdicion) {
            actualizarActividadAlumno(id, actividadAlumno)
                .then(() => {
                    alert("Actividad del alumno actualizada correctamente");
                    navegar("/Actividades");
                })
                .catch(error => console.error("Error actualizando actividad alumno:", error));
        } else {
            crearActividadAlumno(actividadAlumno)
                .then(() => {
                    alert("Actividad del alumno creada correctamente");
                    navegar("/Actividades");
                })
                .catch(error => console.error("Error creando actividad alumno:", error));
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4 shadow-lg" style={{ width: "400px", borderRadius: "10px" }}>
                <h2 className="text-center">
                    {esEdicion ? "Modificar Actividad Alumno" : "Agregar Actividad Alumno"}
                </h2>
                <form onSubmit={saveActividadAlumno}>
                    <div className="form-group mb-3">
                        <label className="fw-bold">Alumno</label>
                        <select 
                            name="alumnoId"
                            className={`form-control rounded-pill ${errors.alumnoId ? 'is-invalid' : ''}`}
                            value={formData.alumnoId} 
                            onChange={handleChange}
                        >
                            <option value="">Seleccione un alumno</option>
                            {alumnos.map(alumno => (
                                <option key={alumno.id} value={alumno.id}>
                                    {alumno.nombreAlumno} {alumno.apellidoAlumno}
                                </option>
                            ))}
                        </select>
                        {errors.alumnoId && <div className="invalid-feedback">{errors.alumnoId}</div>}
                    </div>

                    <div className="form-group mb-3">
                        <label className="fw-bold">Actividad</label>
                        <select 
                            name="actividadId"
                            className={`form-control rounded-pill ${errors.actividadId ? 'is-invalid' : ''}`}
                            value={formData.actividadId} 
                            onChange={handleChange}
                        >
                            <option value="">Seleccione una actividad</option>
                            {actividades.map(actividad => (
                                <option key={actividad.idActividad} value={actividad.idActividad}>
                                    {actividad.nombreActividad}
                                </option>
                            ))}
                        </select>
                        {errors.actividadId && <div className="invalid-feedback">{errors.actividadId}</div>}
                    </div>

                    <div className="form-group mb-3">
                        <label className="fw-bold">Número de Semana</label>
                        <input 
                            type="number" 
                            name="numeroSemana"
                            className={`form-control rounded-pill ${errors.numeroSemana ? 'is-invalid' : ''}`}
                            value={formData.numeroSemana} 
                            onChange={handleChange}
                            min="1"
                            max="52"
                        />
                        {errors.numeroSemana && <div className="invalid-feedback">{errors.numeroSemana}</div>}
                    </div>

                    <button type="submit" className="btn btn-primary w-100 rounded-pill">
                        {esEdicion ? "Actualizar" : "Guardar"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ActividadAlumnoComponent;