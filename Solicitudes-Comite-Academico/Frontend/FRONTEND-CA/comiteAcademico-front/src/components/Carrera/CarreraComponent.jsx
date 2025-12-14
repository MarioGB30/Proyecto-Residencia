import React, { useEffect, useState } from "react";
import { crearCarrera, obtenerCarreraPorId, actualizarCarrera } from '../../service/CarreraService'
import { useNavigate, useParams } from "react-router-dom";
import '../../styles/form.css';
import '../../styles/colors.css';

export const CarreraComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    const [formData, setFormData] = useState({
        nombre: ''
    });
    
    const [errors, setErrors] = useState({
        nombre: ''
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Limpiar estado al montar el componente
        setFormData({ nombre: '' });
        setErrors({ nombre: '' });

        // Si es edición, cargar los datos de la carrera
        if (esEdicion && id) {
            setLoading(true);
            obtenerCarreraPorId(id)
                .then((response) => {
                    if (response.data) {
                        setFormData({
                            nombre: response.data.nombre || ''
                        });
                    }
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error obteniendo carrera:", error);
                    alert("Error al cargar la carrera para editar.");
                    setLoading(false);
                });
        }
    }, [id, esEdicion]);

    function validaForm() {
        let valid = true;
        const errorsCopy = { nombre: '' };

        if (!formData.nombre.trim()) {
            errorsCopy.nombre = 'El nombre de la carrera es requerido';
            valid = false;
        } else if (formData.nombre.trim().length < 2) {
            errorsCopy.nombre = 'El nombre debe tener al menos 2 caracteres';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!validaForm()) return;

        setLoading(true);

        const accionPromise = esEdicion
            ? actualizarCarrera(id, formData)
            : crearCarrera(formData);

        accionPromise
            .then((response) => {
                alert(`Carrera ${esEdicion ? 'actualizada' : 'creada'} correctamente`);
                navegar("/carreras");
            })
            .catch(error => {
                console.error(`Error ${esEdicion ? 'actualizando' : 'creando'} carrera:`, error);
                
                if (error.response) {
                    // Error del servidor
                    if (error.response.status === 400) {
                        alert('Error en los datos enviados. Verifique la información.');
                    } else if (error.response.status === 409) {
                        alert('Ya existe una carrera con ese nombre.');
                    } else {
                        alert(`Error del servidor: ${error.response.status}`);
                    }
                } else if (error.request) {
                    // Error de conexión
                    alert('Error de conexión. Verifique que el servidor esté funcionando.');
                } else {
                    // Otros errores
                    alert(`Error: ${error.message}`);
                }
            })
            .finally(() => {
                setLoading(false);
            });
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
        
        // Limpiar error al escribir
        if(errors[name]) {
            setErrors(prevErrors => ({ ...prevErrors, [name]: '' }));
        }
    }

    function handleCancel() {
        if (window.confirm('¿Está seguro de que desea cancelar? Los cambios no guardados se perderán.')) {
            navegar("/carreras");
        }
    }

    if (loading && esEdicion) {
        return (
            <div className="form-container">
                <div className="form-card">
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando datos de la carrera...
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="form-container">
            <div className="form-card">
                <h2 className="form-title">
                    <i className={`bx ${esEdicion ? 'bxs-edit' : 'bxs-graduation'}`}></i>
                    {esEdicion ? "Modificar Carrera" : "Agregar Nueva Carrera"}
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">
                            <i className='bx bxs-book'></i>
                            Nombre de la Carrera *
                        </label>
                        <input
                            type="text"
                            name="nombre"
                            className={`form-input ${errors.nombre ? 'input-error' : ''}`}
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Ej: Ingeniería en Sistemas Computacionales"
                            disabled={loading}
                            maxLength="100"
                        />
                        {errors.nombre && (
                            <div className="error-message">
                                <i className='bx bx-error-circle'></i>
                                {errors.nombre}
                            </div>
                        )}
                        <div className="form-hint">
                            Máximo 100 caracteres
                        </div>
                    </div>

                    <div className="form-actions">
                        <button 
                            type="button" 
                            className="form-btn btn-cancel" 
                            onClick={handleCancel}
                            disabled={loading}
                        >
                            <i className='bx bx-x'></i> Cancelar
                        </button>
                        <button 
                            type="submit" 
                            className="form-btn btn-submit"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <i className='bx bx-loader-alt bx-spin'></i>
                                    {esEdicion ? "Actualizando..." : "Guardando..."}
                                </>
                            ) : (
                                <>
                                    <i className={`bx ${esEdicion ? 'bx-save' : 'bx-plus-circle'}`}></i>
                                    {esEdicion ? "Actualizar Carrera" : "Guardar Carrera"}
                                </>
                            )}
                        </button>
                    </div>
                </form>

                <div className="form-info">
                    <p><strong>Nota:</strong> Los campos marcados con * son obligatorios.</p>
                    <p>El nombre de la carrera debe ser único en el sistema.</p>
                </div>
            </div>
        </div>
    );
};

export default CarreraComponent;



/*
import React, { useEffect, useState } from "react";
//import { crearCarrera, obtenerCarreraPorId, actualizarCarrera } from "../../services/CarreraService";
import {crearCarrera, obtenerCarreraPorId, actualizarCarrera } from '../../service/CarreraService';
import { useNavigate, useParams } from "react-router-dom";
//import '../../styles/forms.css';
//import '../../styles/colors.css';
import '../../styles/form.css';
import '../../styles/colors.css';

export const CarreraComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        duracionSemestres: 0
    });
    
    const [errors, setErrors] = useState({
        nombre: '',
        descripcion: '',
        duracionSemestres: ''
    });

    useEffect(() => {
        setFormData({ nombre: '', descripcion: '', duracionSemestres: 0 });
        setErrors({ nombre: '', descripcion: '', duracionSemestres: '' });

        if (esEdicion && id) {
            obtenerCarreraPorId(id)
                .then((response) => {
                    setFormData({
                        nombre: response.data.nombre || '',
                        descripcion: response.data.descripcion || '',
                        duracionSemestres: response.data.duracionSemestres || 0
                    });
                })
                .catch(error => {
                    console.error("Error obteniendo carrera:", error);
                    alert("Error al cargar la carrera para editar.");
                });
        }
    }, [id, esEdicion]);

    function validaForm() {
        let valid = true;
        const errorsCopy = { nombre: '', descripcion: '', duracionSemestres: '' };

        if (!formData.nombre.trim()) {
            errorsCopy.nombre = 'El nombre de la carrera es requerido';
            valid = false;
        }
        
        if (!formData.descripcion.trim()) {
            errorsCopy.descripcion = 'La descripción es requerida';
            valid = false;
        }
        
        if (formData.duracionSemestres <= 0) {
            errorsCopy.duracionSemestres = 'La duración debe ser mayor a 0';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const accionPromise = esEdicion
            ? actualizarCarrera(id, formData)
            : crearCarrera(formData);

        accionPromise
            .then(() => {
                alert(`Carrera ${esEdicion ? 'actualizada' : 'creada'} correctamente`);
                navegar("/carreras");
            })
            .catch(error => {
                console.error(`Error ${esEdicion ? 'actualizando' : 'creando'} carrera:`, error);
                alert(`Error al ${esEdicion ? 'actualizar' : 'crear'} la carrera.`);
            });
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: name === 'duracionSemestres' ? parseInt(value) || 0 : value
        }));
        
        if(errors[name]) {
            setErrors(prevErrors => ({ ...prevErrors, [name]: '' }));
        }
    }

    function handleCancel() {
        navegar("/carreras");
    }

    return (
        <div className="form-container">
            <div className="form-card">
                <h2 className="form-title">
                    <i className={`bx ${esEdicion ? 'bxs-edit' : 'bxs-graduation'}`}></i>
                    {esEdicion ? "Modificar Carrera" : "Agregar Nueva Carrera"}
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">
                            <i className='bx bxs-book'></i>
                            Nombre de la Carrera
                        </label>
                        <input
                            type="text"
                            name="nombre"
                            className={`form-input ${errors.nombre ? 'input-error' : ''}`}
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Ej: Ingeniería en Sistemas Computacionales"
                        />
                        {errors.nombre && <div className="error-message">
                            <i className='bx bx-error-circle'></i>{errors.nombre}
                        </div>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <i className='bx bxs-detail'></i>
                            Descripción
                        </label>
                        <textarea
                            name="descripcion"
                            className={`form-textarea ${errors.descripcion ? 'input-error' : ''}`}
                            value={formData.descripcion}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Describe brevemente la carrera..."
                        />
                        {errors.descripcion && <div className="error-message">
                            <i className='bx bx-error-circle'></i>{errors.descripcion}
                        </div>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <i className='bx bxs-time'></i>
                            Duración (Semestres)
                        </label>
                        <input
                            type="number"
                            name="duracionSemestres"
                            className={`form-input ${errors.duracionSemestres ? 'input-error' : ''}`}
                            value={formData.duracionSemestres}
                            onChange={handleChange}
                            min="1"
                            max="20"
                            placeholder="Ej: 8"
                        />
                        {errors.duracionSemestres && <div className="error-message">
                            <i className='bx bx-error-circle'></i>{errors.duracionSemestres}
                        </div>}
                    </div>

                    <div className="form-actions">
                        <button type="button" className="form-btn btn-cancel" onClick={handleCancel}>
                            <i className='bx bx-x'></i> Cancelar
                        </button>
                        <button type="submit" className="form-btn btn-submit">
                            <i className={`bx ${esEdicion ? 'bx-save' : 'bx-plus-circle'}`}></i>
                            {esEdicion ? "Actualizar Carrera" : "Guardar Carrera"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CarreraComponent;
*/