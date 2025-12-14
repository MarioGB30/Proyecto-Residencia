import React, { useEffect, useState } from 'react';
import { crearEmpleado, obtenerEmpleado, actualizarEmpleado } from '../../services/EmpleadoService';
import { listPuestos } from '../../services/PuestoService';
import { useNavigate, useParams } from 'react-router-dom';
import './EmpleadoComponent.css';

const EmpleadoComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [puestos, setPuestos] = useState([]);
  const [form, setForm] = useState({ claveEmpleado: '', nombreEmpleado: '', numeroCelular: '', idPuesto: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    listPuestos().then(r => setPuestos(r.data || [])).catch(e => console.error(e));
    if (id) {
      obtenerEmpleado(id).then(r => {
        const d = r.data;
        setForm({ claveEmpleado: d.claveEmpleado || '', nombreEmpleado: d.nombreEmpleado || '', numeroCelular: d.numeroCelular || '', idPuesto: d.puesto?.idPuesto || '' });
      }).catch(e => console.error(e));
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await actualizarEmpleado(id, { claveEmpleado: form.claveEmpleado, nombreEmpleado: form.nombreEmpleado, numeroCelular: form.numeroCelular, idPuesto: form.idPuesto });
        alert('Empleado actualizado');
      } else {
        await crearEmpleado({ claveEmpleado: form.claveEmpleado, nombreEmpleado: form.nombreEmpleado, numeroCelular: form.numeroCelular, idPuesto: form.idPuesto });
        alert('Empleado creado');
      }
      navigate('/empleados');
    } catch (err) {
      console.error(err);
      alert('Error al guardar');
    } finally { setLoading(false); }
  };

  return (
    <div className="form-card">
      <header className="form-card-header">
        <h3>{id ? 'Editar Empleado' : 'Nuevo Empleado'}</h3>
        <p className="muted">Rellena los datos del empleado y guarda los cambios.</p>
      </header>

      <form onSubmit={handleSubmit} className="form-grid" aria-label="Formulario de empleado">
        <div className="form-row">
          <label htmlFor="claveEmpleado">Clave</label>
          <input id="claveEmpleado" name="claveEmpleado" placeholder="Ej: EMP001" value={form.claveEmpleado} onChange={handleChange} required />
        </div>

        <div className="form-row">
          <label htmlFor="nombreEmpleado">Nombre completo</label>
          <input id="nombreEmpleado" name="nombreEmpleado" placeholder="Nombre y apellidos" value={form.nombreEmpleado} onChange={handleChange} required />
        </div>

        <div className="form-row">
          <label htmlFor="numeroCelular">Celular</label>
          <input id="numeroCelular" name="numeroCelular" placeholder="10 dígitos" value={form.numeroCelular} onChange={handleChange} />
        </div>

        <div className="form-row">
          <label htmlFor="idPuesto">Puesto</label>
          <select id="idPuesto" name="idPuesto" value={form.idPuesto} onChange={handleChange} required>
            <option value="">-- Seleccionar puesto --</option>
            {puestos.map(p => (<option key={p.idPuesto} value={p.idPuesto}>{p.nombre}</option>))}
          </select>
        </div>

        <div className="form-actions">
          <button className="btn primary" type="submit" disabled={loading}>
            {loading ? 'Guardando...' : (id ? 'Actualizar' : 'Crear')}
          </button>
          <button type="button" className="btn outline" onClick={() => navigate('/empleados')}>Cancelar</button>
        </div>
      </form>
    </div>
  );
};

export default EmpleadoComponent;
