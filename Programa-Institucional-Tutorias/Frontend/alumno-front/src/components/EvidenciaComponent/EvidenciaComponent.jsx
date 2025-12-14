import React, { useEffect, useState } from "react";
import { crearEvidencia, obtenerEvidencialPorId, actualizarEvidencia } from "../../services/EvidenciaService";
import { useNavigate, useParams } from "react-router-dom";
import './EvidenciaComponent.css'; // Importa los nuevos estilos

export const EvidenciaComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    const [descripcion, setDescripcion] = useState('');
    const [errors, setErrors] = useState({ descripcion: '' });

    useEffect(() => {
        if (esEdicion && id) {
            obtenerEvidencialPorId(id)
                .then((response) => {
                    setDescripcion(response.data.descripcion || ''); // Asegura que no sea null
                })
                .catch(error => {
                    console.error("Error obteniendo evidencia:", error);
                    alert("Error al cargar la evidencia para editar.");
                });
        } else {
            // Resetea para el modo 'Agregar'
            setDescripcion('');
            setErrors({ descripcion: '' });
        }
    }, [id, esEdicion]);

    function validaForm() {
        let valid = true;
        const errorsCopy = { descripcion: '' }; // Resetea errores

        if (!descripcion.trim()) {
            errorsCopy.descripcion = 'La descripción de la evidencia es requerida';
            valid = false;
        }
        // Puedes añadir más validaciones aquí si es necesario (longitud mínima/máxima, etc.)

        setErrors(errorsCopy);
        return valid;
    }

    function saveEvidencia(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const evidencia = { descripcion };

        const accionPromise = esEdicion
            ? actualizarEvidencia(id, evidencia)
            : crearEvidencia(evidencia);

        accionPromise
            .then(() => {
                alert(`Evidencia ${esEdicion ? 'actualizada' : 'creada'} correctamente`);
                navegar("/Evidencias"); // Redirige a la lista
            })
            .catch(error => {
                console.error(`Error ${esEdicion ? 'actualizando' : 'creando'} evidencia:`, error);
                alert(`Error al ${esEdicion ? 'actualizar' : 'crear'} la evidencia.`);
            });
    }

    function handleCancel() {
        navegar("/Evidencias"); // Vuelve a la lista
    }

    return (
        <div className="evidencia-form-container">
            <div className="form-card">
                <h2 className="form-title">
                    {/* Icono dinámico según modo */}
                    <i className={`bx ${esEdicion ? 'bxs-edit' : 'bxs-file-plus'}`}></i>
                    {esEdicion ? "Modificar Evidencia" : "Agregar Nueva Evidencia"}
                </h2>

                <form onSubmit={saveEvidencia}>
                    <div className="form-group">
                        <label className="form-label">
                            {/* Icono para el campo descripción */}
                            <i className='bx bxs-detail'></i>
                            Descripción de la Evidencia
                        </label>
                        {/* Usamos textarea para descripciones potencialmente más largas */}
                        <textarea
                            className={`form-textarea ${errors.descripcion ? 'input-error' : ''}`} // Clase específica para textarea
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            rows="5" // Define unas filas iniciales
                            placeholder="Describe la evidencia requerida o presentada..."
                        />
                        {errors.descripcion && <div className="error-message">{errors.descripcion}</div>}
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-actions">
                        <button type="button" className="form-btn btn-cancel" onClick={handleCancel}>
                             <i className='bx bx-x'></i> Cancelar
                        </button>
                        <button type="submit" className="form-btn btn-submit">
                            {/* Icono dinámico para el botón */}
                           <i className={`bx ${esEdicion ? 'bx-save' : 'bx-plus-circle'}`}></i>
                            {esEdicion ? "Actualizar Evidencia" : "Guardar Evidencia"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EvidenciaComponent;
