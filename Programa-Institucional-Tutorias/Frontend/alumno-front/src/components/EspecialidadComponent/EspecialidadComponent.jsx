// components/especialidad/EspecialidadComponent.jsx
import React, { useEffect, useState } from "react";
import { crearEspecialidad, obtenerEspecialidadPorId, actualizarEspecialidad } from "../../services/EspecialidadService"; // Verifica ruta
import { useNavigate, useParams } from "react-router-dom";
import './EspecialidadComponent.css'; // <--- IMPORTANTE: Importa el CSS

export const EspecialidadComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: ''
    });
    const [errors, setErrors] = useState({
        nombre: '',
        descripcion: ''
    });

    useEffect(() => {
        // Limpia estado al cambiar modo/id
        setFormData({ nombre: '', descripcion: '' });
        setErrors({ nombre: '', descripcion: '' });

        if (esEdicion && id) {
            obtenerEspecialidadPorId(id)
                .then((response) => {
                    setFormData({
                        nombre: response.data.nombre || '',
                        descripcion: response.data.descripcion || ''
                    });
                })
                .catch(error => {
                    console.error("Error obteniendo especialidad:", error);
                    alert("Error al cargar la especialidad para editar.");
                });
        }
    }, [id, esEdicion]);

    function validaForm() {
        let valid = true;
        const errorsCopy = { nombre: '', descripcion: '' };

        if (!formData.nombre.trim()) {
            errorsCopy.nombre = 'El nombre de la especialidad es requerido';
            valid = false;
        }
        if (!formData.descripcion.trim()) {
            errorsCopy.descripcion = 'La descripción es requerida';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const accionPromise = esEdicion
            ? actualizarEspecialidad(id, formData)
            : crearEspecialidad(formData);

        accionPromise
            .then(() => {
                alert(`Especialidad ${esEdicion ? 'actualizada' : 'creada'} correctamente`);
                // Asegúrate que la ruta sea correcta
                navegar("/especialidades"); // O /Especialidades
            })
            .catch(error => {
                console.error(`Error ${esEdicion ? 'actualizando' : 'creando'} especialidad:`, error);
                alert(`Error al ${esEdicion ? 'actualizar' : 'crear'} la especialidad.`);
            });
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
         // Limpia error al escribir
         if(errors[name]) {
             setErrors(prevErrors => ({ ...prevErrors, [name]: '' }));
         }
    }

    function handleCancel() {
         // Asegúrate que la ruta sea correcta
        navegar("/especialidades"); // O /Especialidades
    }

    return (
        // Contenedor principal
        <div className="especialidad-form-container">
            {/* Tarjeta del formulario */}
            <div className="form-card">
                <h2 className="form-title">
                    {/* Icono representativo y dinámico */}
                    <i className={`bx ${esEdicion ? 'bxs-edit' : 'bxs-book-add'}`}></i> {/* Alternativa: bxs-award */}
                    {esEdicion ? "Modificar Especialidad" : "Agregar Nueva Especialidad"}
                </h2>

                <form onSubmit={handleSubmit}>
                    {/* Campo Nombre */}
                    <div className="form-group">
                        <label className="form-label">
                            <i className='bx bxs-label'></i> {/* Icono para nombre */}
                            Nombre de la Especialidad
                        </label>
                        <input
                            type="text"
                            name="nombre"
                            className={`form-input ${errors.nombre ? 'input-error' : ''}`}
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Ej: Desarrollo de Software Multiplataforma"
                        />
                        {errors.nombre && <div className="error-message">{errors.nombre}</div>}
                    </div>

                    {/* Campo Descripción */}
                    <div className="form-group">
                        <label className="form-label">
                            <i className='bx bxs-detail'></i> {/* Icono para descripción */}
                            Descripción
                        </label>
                        <textarea
                            name="descripcion"
                            className={`form-textarea ${errors.descripcion ? 'input-error' : ''}`}
                            value={formData.descripcion}
                            onChange={handleChange}
                            rows="4" // Ajusta filas según necesites
                            placeholder="Describe brevemente la especialidad..."
                        />
                        {errors.descripcion && <div className="error-message">{errors.descripcion}</div>}
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-actions">
                        <button type="button" className="form-btn btn-cancel" onClick={handleCancel}>
                            <i className='bx bx-x'></i> Cancelar
                        </button>
                        <button type="submit" className="form-btn btn-submit">
                            <i className={`bx ${esEdicion ? 'bx-save' : 'bx-plus-circle'}`}></i>
                            {esEdicion ? "Actualizar Especialidad" : "Guardar Especialidad"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EspecialidadComponent;