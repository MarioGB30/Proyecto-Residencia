import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { obtenerEmpleadoPorId } from '../../service/EmpleadoService';
import {
    obtenerRolesPorEmpleado,
    obtenerRolesNoAsignados,
    asignarRolEmpleado,
    eliminarRolEmpleado
} from '../../service/EmpleadoRolService.js';
import "../../styles/tables.css";
import "../../styles/colors.css";
//import "./EmpleadoDetalleComponent.css"; // CSS específico si quieres

export const EmpleadoDetalleComponent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [empleado, setEmpleado] = useState(null);
    const [rolesAsignados, setRolesAsignados] = useState([]);
    const [rolesNoAsignados, setRolesNoAsignados] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('detalles'); // 'detalles' o 'roles'
    const [rolSeleccionado, setRolSeleccionado] = useState(null);
    const [accionLoading, setAccionLoading] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, [id]);

    const cargarDatos = async () => {
        try {
            setLoading(true);

            // Obtener datos completos del empleado, incluyendo los roles
            const respEmpleado = await obtenerEmpleadoPorId(id);
            setEmpleado(respEmpleado.data);

            // Aquí obtenemos los roles asignados directamente desde el empleado
            const rolesAsignadosEmpleado = respEmpleado.data.roles || [];
            setRolesAsignados(rolesAsignadosEmpleado);

            // Obtener roles no asignados desde el servicio de roles
            const respNoAsignados = await obtenerRolesNoAsignados(id);
            setRolesNoAsignados(respNoAsignados.data);

        } catch (error) {
            console.error('Error al cargar datos del empleado:', error);
            alert('No se pudo cargar la información del empleado.');
            navigate('/empleados');
        } finally {
            setLoading(false);
        }
    };

    /*
    const cargarDatos = async () => {
        try {
            setLoading(true);
            // Obtener datos del empleado
            const respEmpleado = await obtenerEmpleadoPorId(id);
            setEmpleado(respEmpleado.data);

            // Obtener roles asignados
            const respRoles = await obtenerRolesPorEmpleado(id);
            setRolesAsignados(respRoles.data);

            // Obtener roles no asignados
            const respNoAsignados = await obtenerRolesNoAsignados(id);
            setRolesNoAsignados(respNoAsignados.data);

        } catch (error) {
            console.error('Error al cargar datos del empleado:', error);
            alert('No se pudo cargar la información del empleado.');
            navigate('/empleados');
        } finally {
            setLoading(false);
        }
    };
    */

    const handleAsignarRol = async () => {
        if (!rolSeleccionado) return alert('Seleccione un rol para asignar.');

        try {
            setAccionLoading(true);
            await asignarRolEmpleado({ idEmpleado: empleado.idEmpleado, idRol: rolSeleccionado });

            // Buscar el objeto completo del rol en rolesNoAsignados
            const rolAsignado = rolesNoAsignados.find(r => r.idRol === Number(rolSeleccionado));
            if (rolAsignado) {
                setRolesAsignados([...rolesAsignados, rolAsignado]);
                setRolesNoAsignados(rolesNoAsignados.filter(r => r.idRol !== Number(rolSeleccionado)));
                setRolSeleccionado(null);
            }

        } catch (error) {
            console.error('Error al asignar rol:', error);
            alert('No se pudo asignar el rol.');
        } finally {
            setAccionLoading(false);
        }
    };

    /*
    const handleAsignarRol = async () => {
        if (!rolSeleccionado) return alert('Seleccione un rol para asignar.');

        try {
            setAccionLoading(true);
            await asignarRolEmpleado({ idEmpleado: empleado.idEmpleado, idRol: rolSeleccionado });
            // Actualizar las listas localmente
            const rolAsignado = rolesNoAsignados.find(r => r.idRol === rolSeleccionado);
            setRolesAsignados([...rolesAsignados, rolAsignado]);
            setRolesNoAsignados(rolesNoAsignados.filter(r => r.idRol !== rolSeleccionado));
            setRolSeleccionado(null);
        } catch (error) {
            console.error('Error al asignar rol:', error);
            alert('No se pudo asignar el rol.');
        } finally {
            setAccionLoading(false);
        }
    };
    */

    const handleEliminarRol = async (rolId) => {
        if (!window.confirm('¿Desea eliminar este rol del empleado?')) return;

        try {
            setAccionLoading(true);
            await eliminarRolEmpleado(empleado.idEmpleado, rolId);
            // Actualizar las listas localmente
            const rolEliminado = rolesAsignados.find(r => r.idRol === rolId);
            setRolesAsignados(rolesAsignados.filter(r => r.idRol !== rolId));
            setRolesNoAsignados([...rolesNoAsignados, rolEliminado]);
        } catch (error) {
            console.error('Error al eliminar rol:', error);
            alert('No se pudo eliminar el rol.');
        } finally {
            setAccionLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="empleado-detalle-container">
                <div className="loading-state">
                    <i className='bx bx-loader-alt bx-spin'></i> Cargando información del empleado...
                </div>
            </div>
        );
    }

    if (!empleado) {
        return (
            <div className="empleado-detalle-container">
                <div className="error-state">
                    <i className='bx bx-error-circle'></i>
                    <h3>Empleado no encontrado</h3>
                    <button
                        className="btn-primary"
                        onClick={() => navigate('/empleados')}
                    >
                        <i className='bx bx-arrow-back'></i> Volver a Empleados
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="empleado-detalle-container">
            {/* Header con info del empleado */}
            {/* Card con info del empleado */}
            <div className="empleado-card">
                <div className="empleado-header">
                    <i className="bx bx-user empleado-icon"></i>
                    <div>
                        <h2>{empleado.nombreEmpleado}</h2>
                        <p><strong>ID:</strong> #{empleado.idEmpleado}</p>
                        <p><strong>Correo:</strong> {empleado.correo}</p>
                        <p><strong>Teléfono:</strong> {empleado.numeroCelular || empleado.telefonoFijo || 'No disponible'}</p>
                    </div>
                </div>

                <div className="empleado-grid">
                    <div className="empleado-field">
                        <strong>Clave:</strong>
                        <span>{empleado.claveEmpleado}</span>
                    </div>
                    <div className="empleado-field">
                        <strong>Puestos:</strong>
                        <span>{empleado.puestos?.map(p => p.nombre).join(", ") || 'Sin puesto'}</span>
                    </div>
                    <div className="empleado-field">
                        <strong>Correo:</strong>
                        <span>{empleado.correo}</span>
                    </div>
                    <div className="empleado-field">
                        <strong>Celular:</strong>
                        <span>{empleado.numeroCelular || 'No disponible'}</span>
                    </div>
                    <div className="empleado-field">
                        <strong>Teléfono fijo:</strong>
                        <span>{empleado.telefonoFijo || 'No disponible'}</span>
                    </div>
                </div>
            </div>


            {/* Tabs */}
            <div className="tabs-navigation">
                <button
                    className={`tab-button ${activeTab === 'detalles' ? 'active' : ''}`}
                    onClick={() => setActiveTab('detalles')}
                >
                    <i className='bx bx-info-circle'></i> Información
                </button>
                <button
                    className={`tab-button ${activeTab === 'roles' ? 'active' : ''}`}
                    onClick={() => setActiveTab('roles')}
                >
                    <i className='bx bx-briefcase'></i> Roles ({rolesAsignados.length})
                </button>
            </div>

            <div className="tab-content">
                {activeTab === 'detalles' && (
                    <div className="detalles-tab">
                        <div className="info-card">
                            <h3><i className='bx bx-detail'></i> Detalles del Empleado</h3>
                            <div className="info-grid">
                                <div className="info-item"><label>Nombre:</label> <span>{empleado.nombreEmpleado}</span></div>
                                <div className="info-item"><label>Clave:</label> <span>{empleado.claveEmpleado}</span></div>
                                <div className="info-item"><label>Correo:</label> <span>{empleado.correo}</span></div>
                                <div className="info-item"><label>Celular:</label> <span>{empleado.numeroCelular || 'No disponible'}</span></div>
                                <div className="info-item"><label>Teléfono fijo:</label> <span>{empleado.telefonoFijo || 'No disponible'}</span></div>
                                <div className="info-item"><label>Puestos:</label> <span>{empleado.puestos?.map(p => p.nombre).join(", ") || 'Sin puesto'}</span></div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'roles' && (
                    <div className="roles-tab">
                        <div className="roles-actions">
                            <select
                                value={rolSeleccionado || ''}
                                onChange={(e) => setRolSeleccionado(Number(e.target.value))}
                            >
                                <option value="" disabled>Seleccione un rol para asignar</option>
                                {rolesNoAsignados.map((rol) => (
                                    <option key={rol.idRol} value={rol.idRol}>{rol.nombre}</option>
                                ))}
                            </select>
                            <button
                                className="btn-primary"
                                onClick={handleAsignarRol}
                                disabled={accionLoading}
                            >
                                <i className='bx bx-plus'></i> Asignar Rol
                            </button>
                        </div>

                        <div className="table-responsive">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Nombre del Rol</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rolesAsignados.length === 0 ? (
                                        <tr>
                                            <td colSpan="3" className="empty-state">
                                                No hay roles asignados.
                                            </td>
                                        </tr>
                                    ) : (
                                        rolesAsignados.map((rol) => (
                                            <tr key={rol.idRol}>
                                                <td>{rol.idRol}</td>
                                                <td >{rol.nombre}</td>
                                                <td>
                                                    <button
                                                        className="action-btn btn-delete"
                                                        onClick={() => handleEliminarRol(rol.idRol)}
                                                        disabled={accionLoading}
                                                    >
                                                        <i className='bx bx-trash'></i> Eliminar
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmpleadoDetalleComponent;
