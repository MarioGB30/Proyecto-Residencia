import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { obtenerCargos, crearResponsable, obtenerResponsablePorId, actualizarResponsable } from "../../services/ResponsableService";
import './ResponsableComponent.css'; // Importa los nuevos estilos

export const ResponsableComponent = () => {
    const { id } = useParams();
    const esEdicion = Boolean(id);
    const navegar = useNavigate();

    const [nombreResponsable, setNombreResponsable] = useState('');
    const [idCargo, setIdCargo] = useState(''); // Mantener vacío para la opción default
    const [cargos, setCargos] = useState([]);

    const [errors, setErrors] = useState({
        nombreResponsable: '',
        idCargo: ''
    });

    // Cargar Cargos
    useEffect(() => {
        obtenerCargos()
            .then(response => setCargos(response.data || [])) // Asegura array
            .catch(error => console.error("Error obteniendo cargos:", error));
    }, []); // Solo cargar cargos una vez

    // Cargar datos del Responsable si es edición
    useEffect(() => {
        // Limpiar estado antes de cargar (o si no es edición)
        setNombreResponsable('');
        setIdCargo('');
        setErrors({ nombreResponsable: '', idCargo: '' });

        if (esEdicion && id) {
            obtenerResponsablePorId(id)
                .then(response => {
                    const responsable = response.data;
                    setNombreResponsable(responsable.nombreResponsable || '');
                    setIdCargo(responsable.idCargo || ''); // Establece el ID si existe
                })
                .catch(error => console.error("Error obteniendo responsable:", error));
        }
    }, [id, esEdicion]); // Depende de ID y modo

    function validaForm() {
        let valid = true;
        const errorsCopy = { nombreResponsable: '', idCargo: '' }; // Reset

        if (!nombreResponsable.trim()) {
            errorsCopy.nombreResponsable = 'El nombre es requerido';
            valid = false;
        }
        if (!idCargo) { // Valida que idCargo no sea vacío o null
            errorsCopy.idCargo = 'Seleccione un cargo válido';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function saveResponsable(e) {
        e.preventDefault();
        if (!validaForm()) return;

        const responsable = {
            nombreResponsable,
            // Asegúrate de enviar el idCargo como número si tu backend lo espera así
            idCargo: Number(idCargo)
        };

        const accionPromise = esEdicion
            ? actualizarResponsable(id, responsable)
            : crearResponsable(responsable);

        accionPromise
            .then(() => {
                alert(`Responsable ${esEdicion ? 'actualizado' : 'creado'} correctamente`);
                navegar("/Responsables"); // Redirige a la lista correcta
            })
            .catch(error => {
                console.error(`Error ${esEdicion ? 'actualizando' : 'creando'} responsable:`, error);
                alert(`Error al ${esEdicion ? 'actualizar' : 'crear'} el responsable.`);
            });
    }

    function handleCancel() {
        navegar("/Responsables"); // Vuelve a la lista correcta
    }

    return (
        <div className="responsable-form-container"> {/* Contenedor principal */}
            <div className="form-card"> {/* Tarjeta del formulario */}
                <h2 className="form-title">
                    {/* Icono dinámico */}
                    <i className={`bx ${esEdicion ? 'bxs-user-check' : 'bxs-user-plus'}`}></i>
                    {esEdicion ? "Modificar Responsable" : "Agregar Nuevo Responsable"}
                </h2>

                <form onSubmit={saveResponsable}>
                    {/* Nombre del Responsable */}
                    <div className="form-group">
                        <label className="form-label">
                            <i className='bx bxs-user'></i> Nombre del Responsable
                        </label>
                        <input
                            type="text"
                            className={`form-input ${errors.nombreResponsable ? 'input-error' : ''}`}
                            value={nombreResponsable}
                            onChange={(e) => setNombreResponsable(e.target.value)}
                            placeholder="Nombre completo"
                        />
                        {errors.nombreResponsable && <div className="error-message">{errors.nombreResponsable}</div>}
                    </div>

                    {/* Selección de Cargo */}
                    <div className="form-group">
                        <label className="form-label">
                            <i className='bx bxs-briefcase-alt'></i> Cargo
                        </label>
                        <select
                            className={`form-select ${errors.idCargo ? 'input-error' : ''}`}
                            value={idCargo}
                            onChange={(e) => setIdCargo(e.target.value)}
                            required // Hace que la opción default vacía no sea válida
                        >
                            <option value="" disabled>-- Seleccione un cargo --</option>
                            {cargos.map(cargo => (
                                <option key={cargo.idCargo} value={cargo.idCargo}>
                                    {cargo.nombreCargo}
                                </option>
                            ))}
                        </select>
                        {errors.idCargo && <div className="error-message">{errors.idCargo}</div>}
                    </div>

                    {/* Botones de Acción */}
                    <div className="form-actions">
                        <button type="button" className="form-btn btn-cancel" onClick={handleCancel}>
                             <i className='bx bx-x'></i> Cancelar
                        </button>
                        <button type="submit" className="form-btn btn-submit">
                             {/* Icono dinámico */}
                           <i className={`bx ${esEdicion ? 'bx-save' : 'bx-plus-circle'}`}></i>
                            {esEdicion ? "Actualizar Responsable" : "Guardar Responsable"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ResponsableComponent;