import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
//import { createActividad, cargarActividades, cargarAlumnos, cargarActividadAlumno } from '../../services/ActividadService';

const ActividadAlumnoForm = () => {
    const [formData, setFormData] = useState({
        alumnoId: '',
        actividadId: '',
        numeroSemana: ''
    });
    const [actividades, setActividades] = useState([]);
    const [alumnos, setAlumnos] = useState([]);
    const [mensaje, setMensaje] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams(); // Para edición

    useEffect(() => {
        // Cargar lista de actividades y alumnos al montar el componente
        cargarActividades();
        cargarAlumnos();

        // Si hay un ID en la URL, cargar los datos de esa ActividadAlumno
        if (id) {
            cargarActividadAlumno(id);
        }
    }, [id]);

    const cargarActividades = async () => {
        try {
            const response = await fetch('/api/actividades');
            const data = await response.json();
            setActividades(data);
        } catch (error) {
            setMensaje('Error al cargar las actividades');
            console.error('Error:', error);
        }
    };

    const cargarAlumnos = async () => {
        try {
            const response = await fetch('/api/alumnos');
            const data = await response.json();
            setAlumnos(data);
        } catch (error) {
            setMensaje('Error al cargar los alumnos');
            console.error('Error:', error);
        }
    };

    const cargarActividadAlumno = async (actividadAlumnoId) => {
        try {
            setLoading(true);
            const response = await fetch(`/api/actividades-alumno/${actividadAlumnoId}`);
            const data = await response.json();
            setFormData({
                alumnoId: data.alumnoId,
                actividadId: data.actividadId,
                numeroSemana: data.numeroSemana
            });
        } catch (error) {
            setMensaje('Error al cargar los datos de la actividad del alumno');
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMensaje('');

        try {
            const url = id 
                ? `/api/actividades-alumno/${id}`
                : '/api/actividades-alumno';
            
            const method = id ? 'PUT' : 'POST';
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Error en la solicitud');
            }

            setMensaje(id 
                ? 'Actividad del alumno actualizada exitosamente' 
                : 'Actividad del alumno creada exitosamente'
            );
            
            // Redirigir después de un breve momento
            setTimeout(() => {
                navigate('/actividades-alumno');
            }, 2000);

        } catch (error) {
            setMensaje('Error al procesar la solicitud');
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div>Cargando...</div>;
    }

    return (
        <div className="container mt-4">
            <h2>{id ? 'Editar' : 'Crear'} Actividad de Alumno</h2>
            {mensaje && (
                <div className={`alert ${mensaje.includes('Error') ? 'alert-danger' : 'alert-success'}`}>
                    {mensaje}
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="alumnoId" className="form-label">Alumno:</label>
                    <select 
                        className="form-select"
                        id="alumnoId"
                        name="alumnoId"
                        value={formData.alumnoId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccione un alumno</option>
                        {alumnos.map(alumno => (
                            <option key={alumno.id} value={alumno.id}>
                                {alumno.nombreAlumno} {alumno.apellidosAlumno} - {alumno.numeroControl}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="actividadId" className="form-label">Actividad:</label>
                    <select 
                        className="form-select"
                        id="actividadId"
                        name="actividadId"
                        value={formData.actividadId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccione una actividad</option>
                        {actividades.map(actividad => (
                            <option key={actividad.idActividad} value={actividad.idActividad}>
                                {actividad.nombreActividad}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="numeroSemana" className="form-label">Número de Semana:</label>
                    <input 
                        type="number"
                        className="form-control"
                        id="numeroSemana"
                        name="numeroSemana"
                        value={formData.numeroSemana}
                        onChange={handleChange}
                        required
                        min="1"
                        max="52"
                    />
                </div>

                <div className="mb-3">
                    <button 
                        type="submit" 
                        className="btn btn-primary me-2"
                        disabled={loading}
                    >
                        {id ? 'Actualizar' : 'Crear'}
                    </button>
                    <button 
                        type="button" 
                        className="btn btn-secondary"
                        onClick={() => navigate('/actividades-alumno')}
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ActividadAlumnoForm;