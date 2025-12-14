import React, { useEffect, useState } from "react";
import { crearCargo, obtenerCargoPorId, actualizarCargo } from "../../services/CargoService";
import { useNavigate, useParams } from "react-router-dom";
import './CargoComponent.css'; // Asegúrate que esta ruta sea correcta o importa el CSS común

export const CargoComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    const [formData, setFormData] = useState({
        nombreCargo: '',
        descripcion: ''
    });
    const [errors, setErrors] = useState({
        nombreCargo: '',
        descripcion: ''
    });

    // Limpia el estado al cambiar el modo o ID
    useEffect(() => {
        setFormData({ nombreCargo: '', descripcion: '' });
        setErrors({ nombreCargo: '', descripcion: '' });

        if (esEdicion && id) {
            obtenerCargoPorId(id)
                .then((response) => {
                    setFormData({
                        nombreCargo: response.data.nombreCargo || '',
                        descripcion: response.data.descripcion || ''
                    });
                })
                .catch(error => {
                    console.error("Error obteniendo cargo:", error);
                    alert("Error al cargar el cargo para editar.");
                });
        }
    }, [id, esEdicion]); // Dependencias correctas

    function validaForm() {
        let valid = true;
        const errorsCopy = { nombreCargo: '', descripcion: '' };

        if (!formData.nombreCargo.trim()) {
            errorsCopy.nombreCargo = 'El nombre del cargo es requerido';
            valid = false;
        }
        if (!formData.descripcion.trim()) {
            errorsCopy.descripcion = 'La descripción del cargo es requerida';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const accionPromise = esEdicion
            ? actualizarCargo(id, formData)
            : crearCargo(formData);

        accionPromise
            .then(() => {
                alert(`Cargo ${esEdicion ? 'actualizado' : 'creado'} correctamente`);
                // Asegúrate que la ruta sea correcta ('/cargos' o '/Cargos')
                navegar("/Cargos"); // O la ruta que tengas definida para la lista
            })
            .catch(error => {
                console.error(`Error ${esEdicion ? 'actualizando' : 'creando'} cargo:`, error);
                alert(`Error al ${esEdicion ? 'actualizar' : 'crear'} el cargo.`);
            });
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    }

    function handleCancel() {
        // Asegúrate que la ruta sea correcta ('/cargos' o '/Cargos')
        navegar("/Cargos"); // O la ruta que tengas definida para la lista
    }


    return (
        // Usa la clase específica o una genérica como 'form-page-container'
        <div className="cargo-form-container">
            {/* Las clases internas ya usan los nombres genéricos */}
            <div className="form-card">
                <h2 className="form-title">
                    {/* Icono representativo para Cargo */}
                    <i className={`bx ${esEdicion ? 'bxs-edit' : 'bxs-briefcase-alt-2'}`}></i>
                    {esEdicion ? "Modificar Cargo" : "Agregar Nuevo Cargo"}
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">
                            {/* Icono para Nombre de Cargo */}
                            <i className='bx bxs-user-badge'></i>
                            Nombre del Cargo
                        </label>
                        <input
                            type="text"
                            name="nombreCargo"
                            className={`form-input ${errors.nombreCargo ? 'input-error' : ''}`}
                            value={formData.nombreCargo}
                            onChange={handleChange}
                            placeholder="Ej: Coordinador Académico"
                        />
                        {errors.nombreCargo && <div className="error-message">{errors.nombreCargo}</div>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            {/* Icono para Descripción */}
                            <i className='bx bxs-detail'></i>
                            Descripción
                        </label>
                        <textarea
                            name="descripcion"
                            className={`form-textarea ${errors.descripcion ? 'input-error' : ''}`}
                            value={formData.descripcion}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Describe las funciones y responsabilidades principales..."
                        />
                        {errors.descripcion && <div className="error-message">{errors.descripcion}</div>}
                    </div>

                    <div className="form-actions">
                        {/* Usa handleCancel en onClick */}
                        <button type="button" className="form-btn btn-cancel" onClick={handleCancel}>
                            <i className='bx bx-x'></i> Cancelar
                        </button>
                        <button type="submit" className="form-btn btn-submit">
                            <i className={`bx ${esEdicion ? 'bx-save' : 'bx-plus-circle'}`}></i>
                            {esEdicion ? "Actualizar Cargo" : "Guardar Cargo"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CargoComponent;