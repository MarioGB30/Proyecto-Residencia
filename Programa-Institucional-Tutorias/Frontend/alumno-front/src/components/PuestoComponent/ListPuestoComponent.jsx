import React, { useEffect, useState } from 'react';
import { listPuestos, eliminarPuesto } from '../../services/PuestoService';
import { useNavigate } from 'react-router-dom';

const ListPuestoComponent = () => {
  const [puestos, setPuestos] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { cargar(); }, []);

  const cargar = () => {
    listPuestos()
      .then(r => setPuestos(r.data || []))
      .catch(e => { console.error(e); setError('No se pudieron cargar los puestos'); });
  };

  const handleDelete = (id) => {
    if (!confirm('¿Eliminar puesto?')) return;
    eliminarPuesto(id)
      .then(() => cargar())
      .catch((e) => { console.error(e); alert('Error al eliminar'); });
  };

  return (
    <div className="list-container">
      <div className="list-head">
        <h3>Puestos</h3>
        <div>
          <button onClick={() => navigate('/puestos/formulario')} className="btn">Nuevo Puesto</button>
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      <table className="list-table">
        <thead>
          <tr><th>Nombre</th><th>Descripción</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {puestos.map(p => (
            <tr key={p.idPuesto}>
              <td>{p.nombre}</td>
              <td>{p.descripcion || '-'}</td>
              <td>
                <button onClick={() => navigate(`/puestos/formulario/editar/${p.idPuesto}`)} className="btn small">Editar</button>
                <button onClick={() => handleDelete(p.idPuesto)} className="btn small danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListPuestoComponent;
