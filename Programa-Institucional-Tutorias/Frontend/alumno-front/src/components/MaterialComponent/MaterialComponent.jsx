import React, { useEffect, useState } from "react";
import { crearMaterial, obtenerMaterialPorId, actualizarMaterial } from "../../services/MaterialService";
import { useNavigate, useParams } from "react-router-dom";
import './MaterialComponent.css'; // Importa los nuevos estilos

export const MaterialComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    const [descripcion, setDescripcion] = useState('');
    const [errors, setErrors] = useState({ descripcion: '' });

    useEffect(() => {
        // Limpia el estado y errores al montar o cambiar ID/modo
        setDescripcion('');
        setErrors({ descripcion: '' });

        if (esEdicion && id) {
            obtenerMaterialPorId(id)
                .then((response) => {
                    setDescripcion(response.data.descripcion || ''); // Asegura que no sea null
                })
                .catch(error => {
                    console.error("Error obteniendo material:", error);
                    alert("Error al cargar el material para editar.");
                });
        }
    }, [id, esEdicion]); // Dependencias correctas

    function validaForm() {
        let valid = true;
        const errorsCopy = { descripcion: '' }; // Resetea errores

        if (!descripcion.trim()) {
            errorsCopy.descripcion = 'La descripción del material es requerida';
            valid = false;
        }
        // Puedes añadir más validaciones (ej: longitud mínima)
        // else if (descripcion.trim().length < 10) {
        //     errorsCopy.descripcion = 'La descripción debe tener al menos 10 caracteres';
        //     valid = false;
        // }

        setErrors(errorsCopy);
        return valid;
    }

    function saveMaterial(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const material = { descripcion };

        const accionPromise = esEdicion
            ? actualizarMaterial(id, material)
            : crearMaterial(material);

        accionPromise
            .then(() => {
                alert(`Material ${esEdicion ? 'actualizado' : 'creado'} correctamente`);
                navegar("/Materiales"); // Redirige a la lista
            })
            .catch(error => {
                console.error(`Error ${esEdicion ? 'actualizando' : 'creando'} material:`, error);
                alert(`Error al ${esEdicion ? 'actualizar' : 'crear'} el material.`);
            });
    }

    function handleCancel() {
        navegar("/Materiales"); // Vuelve a la lista
    }

    return (
        <div className="material-form-container"> {/* Contenedor principal */}
            <div className="form-card"> {/* Tarjeta del formulario */}
                <h2 className="form-title">
                    {/* Icono dinámico: bxs-book-content o bxs-layer-plus/bxs-edit */}
                    <i className={`bx ${esEdicion ? 'bxs-edit' : 'bxs-layer-plus'}`}></i>
                    {esEdicion ? "Modificar Material" : "Agregar Nuevo Material"}
                </h2>

                <form onSubmit={saveMaterial}>
                    <div className="form-group">
                        <label className="form-label">
                            {/* Icono para descripción */}
                            <i className='bx bxs-pen'></i>
                            Descripción del Material
                        </label>
                        {/* Textarea para la descripción */}
                        <textarea
                            className={`form-textarea ${errors.descripcion ? 'input-error' : ''}`}
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            rows="4" // Filas iniciales
                            placeholder="Escribe una descripción detallada del material..."
                        />
                        {errors.descripcion && <div className="error-message">{errors.descripcion}</div>}
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-actions">
                        <button type="button" className="form-btn btn-cancel" onClick={handleCancel}>
                             <i className='bx bx-x'></i> Cancelar
                        </button>
                        <button type="submit" className="form-btn btn-submit">
                            {/* Icono dinámico */}
                           <i className={`bx ${esEdicion ? 'bx-save' : 'bx-plus-circle'}`}></i>
                            {esEdicion ? "Actualizar Material" : "Guardar Material"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MaterialComponent;