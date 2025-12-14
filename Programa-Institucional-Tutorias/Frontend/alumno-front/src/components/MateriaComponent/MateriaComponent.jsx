import React, { useEffect, useState } from "react";
// Quitar import de bootstrap.min.css si lista.css ya lo incluye o define estilos base
// import 'bootstrap/dist/css/bootstrap.min.css';
import { crearMateria, obtenerMateriaPorId, actualizarMateria } from "../../services/MateriaService";
import { useNavigate, useParams } from "react-router-dom";
// Asegúrate que la ruta sea correcta y que el archivo CSS exista
//import '../lista.css'; // Importar los estilos compartidos
import 'bootstrap-icons/font/bootstrap-icons.css'; // Asegurar iconos
import './MateriaComponent.css';

export const MateriaComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    // Estados para los inputs
    const [claveMateria, setClaveMateria] = useState('');
    const [satca, setSatca] = useState('');
    const [carrera, setCarrera] = useState('');
    const [nombreMateria, setNombreMateria] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [loading, setLoading] = useState(esEdicion); // Inicia cargando si es edición
    const [errorCarga, setErrorCarga] = useState(null); // Error al cargar datos para editar

    // Estados para errores de validación
    const [errors, setErrors] = useState({
        claveMateria: '',
        satca: '',
        carrera: '',
        nombreMateria: '',
        descripcion: ''
    });

    // Cargar datos si es edición
    useEffect(() => {
        if (esEdicion) {
            setLoading(true);
            setErrorCarga(null);
            obtenerMateriaPorId(id)
                .then((response) => {
                    const materia = response.data;
                    setClaveMateria(materia.claveMateria || ''); // Asegurar valor inicial
                    setSatca(materia.satca || '');
                    setCarrera(materia.carrera || '');
                    setNombreMateria(materia.nombreMateria || '');
                    setDescripcion(materia.descripcion || '');
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error obteniendo materia:", error);
                    setErrorCarga("No se pudieron cargar los datos de la materia para editar.");
                    setLoading(false);
                });
        }
        // Si no es edición, no necesitamos cargar nada
    }, [id, esEdicion]);

    // Función de validación
    function validaForm() {
        let valid = true;
        const errorsCopy = { claveMateria: '', satca: '', carrera: '', nombreMateria: '', descripcion: '' }; // Resetear

        if (!claveMateria.trim()) {
            errorsCopy.claveMateria = 'La clave de la materia es requerida';
            valid = false;
        }
        if (!satca.trim()) {
            errorsCopy.satca = 'El SATCA es requerido';
            valid = false;
        }
        if (!carrera.trim()) {
            errorsCopy.carrera = 'La carrera es requerida';
            valid = false;
        }
        if (!nombreMateria.trim()) {
            errorsCopy.nombreMateria = 'El nombre de la materia es requerido';
            valid = false;
        }
        if (!descripcion.trim()) {
            errorsCopy.descripcion = 'La descripción es requerida';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    // Función para guardar o actualizar
    function saveMateria(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const materia = { claveMateria, satca, carrera, nombreMateria, descripcion };

        const promesa = esEdicion
            ? actualizarMateria(id, materia)
            : crearMateria(materia);

        promesa
            .then(() => {
                alert(`Materia ${esEdicion ? 'actualizada' : 'creada'} correctamente ✅`);
                navegar("/materias"); // Volver a la lista
            })
            .catch(error => {
                console.error(`Error ${esEdicion ? 'actualizando' : 'creando'} materia:`, error);
                // Mostrar un error más específico si es posible
                alert(`❌ Error al ${esEdicion ? 'actualizar' : 'guardar'} la materia. ${error.response?.data?.mensaje || 'Intente de nuevo.'}`);
            });
    }

    // Mostrar estado de carga mientras se obtienen datos para editar
    if (loading) {
        return (
            <div className="list-materia-container form-view-container">
                <div className="loading-state" style={{marginTop: '100px'}}> {/* Reutilizar estilo de carga */}
                     <i className="bi bi-arrow-clockwise"></i>
                     <p>Cargando datos de la materia...</p>
                </div>
            </div>
        );
    }

    // Mostrar error si no se pudieron cargar los datos para editar
     if (errorCarga) {
        return (
            <div className="list-materia-container form-view-container">
                 <button type="button" className="btn-back-to-list" onClick={() => navegar('/materias')}>
                    <i className="bi bi-arrow-left-circle-fill"></i>
                    Volver a la Lista
                </button>
                 <div className="error-message" style={{maxWidth: '650px', width: '100%', marginTop: '20px'}}>
                    <i className="bi bi-exclamation-triangle-fill"></i>
                    <span>{errorCarga}</span>
                </div>
            </div>
        );
    }

    return (
        // Contenedor principal con padding y fondo
        <div className="list-materia-container form-view-container">

             {/* Botón para volver a la lista */}
             <button type="button" className="btn-back-to-list" onClick={() => navegar('/materias')}>
                <i className="bi bi-arrow-left-circle-fill"></i>
                Volver a la Lista
             </button>

            {/* Tarjeta que contiene el formulario */}
            <div className="form-card-container">
                {/* Título dinámico con icono */}
                <h1 className="form-card-title">
                    <i className={`bi ${esEdicion ? 'bi-pencil-square' : 'bi-journal-plus'}`}></i>
                    {esEdicion ? "Modificar Materia" : "Registrar Nueva Materia"}
                </h1>

                <form onSubmit={saveMateria} noValidate> {/* Añadir noValidate para que el navegador no interfiera con nuestra validación */}
                    {/* Campo Clave Materia */}
                    <div className="form-field-group">
                        <label htmlFor="claveMateria" className="form-label">
                           <i className="bi bi-upc-scan"></i> Clave de Materia
                        </label>
                        <input
                            type="text"
                            id="claveMateria"
                            name="claveMateria"
                            className={`form-input ${errors.claveMateria ? 'is-invalid' : ''}`}
                            value={claveMateria}
                            onChange={(e) => setClaveMateria(e.target.value)}
                            required // Ayuda a la accesibilidad y validación básica
                            aria-describedby="claveMateriaError"
                        />
                        {errors.claveMateria && <div id="claveMateriaError" className="invalid-field-feedback">{errors.claveMateria}</div>}
                    </div>

                    {/* Campo SATCA */}
                    <div className="form-field-group">
                        <label htmlFor="satca" className="form-label">
                           <i className="bi bi-bar-chart-line-fill"></i> SATCA
                        </label>
                        <input
                            type="text"
                            id="satca"
                            name="satca"
                            className={`form-input ${errors.satca ? 'is-invalid' : ''}`}
                            value={satca}
                            onChange={(e) => setSatca(e.target.value)}
                            required
                            aria-describedby="satcaError"
                         />
                        {errors.satca && <div id="satcaError" className="invalid-field-feedback">{errors.satca}</div>}
                    </div>

                    {/* Campo Carrera */}
                    <div className="form-field-group">
                        <label htmlFor="carrera" className="form-label">
                            <i className="bi bi-building"></i> Carrera
                        </label>
                        <input
                            type="text"
                            id="carrera"
                            name="carrera"
                            className={`form-input ${errors.carrera ? 'is-invalid' : ''}`}
                            value={carrera}
                            onChange={(e) => setCarrera(e.target.value)}
                            required
                            aria-describedby="carreraError"
                        />
                        {errors.carrera && <div id="carreraError" className="invalid-field-feedback">{errors.carrera}</div>}
                    </div>

                    {/* Campo Nombre Materia */}
                    <div className="form-field-group">
                        <label htmlFor="nombreMateria" className="form-label">
                           <i className="bi bi-card-heading"></i> Nombre de Materia
                        </label>
                        <input
                            type="text"
                            id="nombreMateria"
                            name="nombreMateria"
                            className={`form-input ${errors.nombreMateria ? 'is-invalid' : ''}`}
                            value={nombreMateria}
                            onChange={(e) => setNombreMateria(e.target.value)}
                            required
                            aria-describedby="nombreMateriaError"
                        />
                        {errors.nombreMateria && <div id="nombreMateriaError" className="invalid-field-feedback">{errors.nombreMateria}</div>}
                    </div>

                    {/* Campo Descripción */}
                    <div className="form-field-group">
                        <label htmlFor="descripcion" className="form-label">
                            <i className="bi bi-text-paragraph"></i> Descripción
                        </label>
                        {/* Usar textarea para descripciones podría ser mejor */}
                        <textarea
                            id="descripcion"
                            name="descripcion"
                            className={`form-input ${errors.descripcion ? 'is-invalid' : ''}`}
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            rows={3} // Definir número de filas visibles
                            required
                            aria-describedby="descripcionError"
                        ></textarea>
                        {errors.descripcion && <div id="descripcionError" className="invalid-field-feedback">{errors.descripcion}</div>}
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-actions">
                         <button
                            type="button"
                            className="form-btn form-btn-secondary"
                            onClick={() => navegar('/materias')} // Usar el botón secundario para cancelar
                        >
                            <i className="bi bi-x-lg"></i> Cancelar
                        </button>
                        <button
                            type="submit"
                            className="form-btn form-btn-primary" // Usar el botón primario
                        >
                            <i className={`bi ${esEdicion ? 'bi-check-lg' : 'bi-save-fill'}`}></i>
                            {esEdicion ? "Actualizar Materia" : "Guardar Materia"}
                        </button>
                    </div>
                </form>
            </div> {/* Fin form-card-container */}
        </div> // Fin list-materia-container
    );
};

export default MateriaComponent;
