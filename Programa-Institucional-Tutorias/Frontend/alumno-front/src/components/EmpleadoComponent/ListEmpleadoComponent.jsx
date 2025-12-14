import React, { useEffect, useState } from 'react';
import { listEmpleados, eliminarEmpleado } from '../../services/EmpleadoService';
import { useNavigate } from 'react-router-dom';

const ListEmpleadoComponent = () => {
  const [empleados, setEmpleados] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { cargar(); }, []);

  const cargar = () => {
    listEmpleados()
      .then(r => setEmpleados(r.data || []))
      .catch(e => { console.error(e); setError('No se pudieron cargar los empleados'); });
  };

  const handleDelete = (id) => {
    if (!confirm('¿Eliminar empleado?')) return;
    eliminarEmpleado(id)
      .then(() => cargar())
      .catch((e) => { console.error(e); alert('Error al eliminar'); });
  };

  return (
    <div className="list-container">
      <div className="list-head">
        <h3>Empleados</h3>
        <div>
          <button onClick={() => navigate('/empleados/formulario')} className="btn">Nuevo</button>
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      <table className="list-table">
        <thead>
          <tr><th>Clave</th><th>Nombre</th><th>Celular</th><th>Puesto</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {empleados.map(emp => (
            <tr key={emp.idEmpleado}>
              <td>{emp.claveEmpleado}</td>
              <td>{emp.nombreEmpleado}</td>
              <td>{emp.numeroCelular || '-'}</td>
              <td>{emp.nombrePuesto || '-'}</td>
              <td>
                <button onClick={() => navigate(`/empleados/formulario/editar/${emp.idEmpleado}`)} className="btn small">Editar</button>
                <button onClick={() => handleDelete(emp.idEmpleado)} className="btn small danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmpleadoComponent;
