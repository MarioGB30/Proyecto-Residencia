import React, { useEffect, useState } from 'react';
import { listarEmpleados, eliminarEmpleado } from '../../service/EmpleadoService';
import { useNavigate } from 'react-router-dom';
import "../../styles/tables1.css";
import "../../styles/colors.css";

export const ListEmpleadoComponent = () => {
    const [empleados, setEmpleados] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteLoading, setDeleteLoading] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        cargarEmpleados();
    }, []);

    function cargarEmpleados() {
        setLoading(true);
        listarEmpleados()
            .then((response) => {
                setEmpleados(response.data || []);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Error al obtener empleados:', error);
                alert('Error al cargar los empleados. Verifique la conexión con el servidor.');
                setLoading(false);
            });
    }

    function deleteEmpleado(id, nombre) {
        if (window.confirm(`¿Está seguro de eliminar al empleado "${nombre}"?\n\nEsta acción no se puede deshacer y podría afectar a registros asociados.`)) {
            setDeleteLoading(id);

            eliminarEmpleado(id)
                .then(() => {
                    alert('Empleado eliminado correctamente');
                    cargarEmpleados();
                })
                .catch(error => {
                    console.error('Error al eliminar empleado:', error);

                    if (error.response) {
                        if (error.response.status === 409) {
                            alert('No se puede eliminar el empleado porque tiene dependencias asociadas.');
                        } else if (error.response.status === 404) {
                            alert('El empleado no fue encontrado.');
                        } else {
                            alert(`Error del servidor: ${error.response.status}`);
                        }
                    } else {
                        alert('Error de conexión al eliminar el empleado.');
                    }
                })
                .finally(() => {
                    setDeleteLoading(null);
                });
        }
    }

    function handleRefresh() {
        cargarEmpleados();
    }

    return (
        <div className="list-container">
            <div className="list-header">
                <div className="list-title-section">
                    <h2 className="list-title">
                        <i className='bx bxs-group'></i>
                        Gestión de Empleados
                    </h2>
                    <p className="list-subtitle">
                        Administre el personal registrado en el sistema
                    </p>
                </div>

                <div className="list-actions">
                    <button
                        type="button"
                        className="btn-refresh"
                        onClick={handleRefresh}
                        disabled={loading}
                        title="Actualizar lista"
                    >
                        <i className='bx bx-refresh'></i>
                        Actualizar
                    </button>
                    <button
                        type="button"
                        className="btn-add"
                        onClick={() => navigate('/empleados/nuevo')}
                        disabled={loading}
                    >
                        <i className='bx bx-plus'></i> Nuevo Empleado
                    </button>
                </div>
            </div>

            <div className="data-table-container">
                {loading ? (
                    <div className="loading-state">
                        <i className='bx bx-loader-alt bx-spin'></i>
                        Cargando empleados...
                    </div>
                ) : empleados.length === 0 ? (
                    <div className="empty-state">
                        <i className='bx bx-user'></i>
                        <h3>No hay empleados registrados</h3>
                        <p>Comience agregando el primer empleado al sistema.</p>
                        <button
                            className="btn-add"
                            onClick={() => navigate('/empleados/nuevo')}
                        >
                            <i className='bx bx-plus'></i> Agregar Primer Empleado
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="table-info">
                            <span className="total-count">
                                <i className='bx bx-stats'></i>
                                Total: {empleados.length} empleado{empleados.length !== 1 ? 's' : ''}
                            </span>
                        </div>

                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th width="80px">
                                        <i className='bx bx-hash'></i> ID
                                    </th>
                                    <th>
                                        <i className='bx bx-id-card'></i> Clave
                                    </th>
                                    <th>
                                        <i className='bx bx-user'></i> Nombre
                                    </th>
                                    <th>
                                        <i className='bx bx-envelope'></i> Correo
                                    </th>
                                    <th>
                                        <i className='bx bx-phone'></i> Celular
                                    </th>
                                    <th>
                                        <i className='bx bx-phone-call'></i> Teléfono Fijo
                                    </th>
                                    <th>
                                        <i className='bx bx-briefcase'></i> Puestos
                                    </th>
                                    <th width="250px">
                                        <i className='bx bx-cog'></i> Acciones
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {empleados.map((empleado) => (
                                    <tr key={empleado.idEmpleado}>
                                        <td data-label="ID">
                                            <span className="id-badge">#{empleado.idEmpleado}</span>
                                        </td>
                                        <td data-label="Clave">
                                            {empleado.claveEmpleado}
                                        </td>
                                        <td data-label="Nombre">
                                            <strong>{empleado.nombreEmpleado}</strong>
                                        </td>
                                        <td data-label="Correo">{empleado.correo}</td>
                                        <td data-label="Celular">{empleado.numeroCelular}</td>
                                        <td data-label="Teléfono">{empleado.telefonoFijo}</td>
                                        <td data-label="Puestos">
                                            {empleado.puestos?.length > 0
                                                ? empleado.puestos.map(p => p.nombre).join(", ")
                                                : <span className="no-alumnos">Sin puesto</span>}
                                        </td>
                                        <td data-label="Acciones">
                                            <div className="action-buttons">
                                                <button
                                                    className="action-btn btn-update"
                                                    onClick={() => navigate(`/empleados/editar/${empleado.idEmpleado}`)}
                                                    title="Editar empleado"
                                                >
                                                    <i className='bx bx-edit-alt'></i> Editar
                                                </button>
                                                <button
                                                    className="action-btn btn-delete"
                                                    onClick={() => deleteEmpleado(empleado.idEmpleado, empleado.nombreEmpleado)}
                                                    disabled={deleteLoading === empleado.idEmpleado}
                                                    title="Eliminar empleado"
                                                >
                                                    {deleteLoading === empleado.idEmpleado ? (
                                                        <i className='bx bx-loader-alt bx-spin'></i>
                                                    ) : (
                                                        <i className='bx bx-trash'></i>
                                                    )}
                                                    {deleteLoading === empleado.idEmpleado ? 'Eliminando...' : 'Eliminar'}
                                                </button>
                                                <button
                                                    className="action-btn btn-view"
                                                    onClick={() => navigate(`/empleados/${empleado.idEmpleado}`)}
                                                    title="Ver detalles del empleado"
                                                >
                                                    <i className='bx bx-show'></i> Ver Detalles
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </>
                )}
            </div>
        </div>
    );
};

export default ListEmpleadoComponent;


