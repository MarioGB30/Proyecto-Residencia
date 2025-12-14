import React, { useEffect, useState } from 'react';
import { crearPuesto, obtenerPuesto, actualizarPuesto } from '../../services/PuestoService';
import { useNavigate, useParams } from 'react-router-dom';
import './PuestoComponent.css';

const PuestoComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', descripcion: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      obtenerPuesto(id).then(r => setForm({ nombre: r.data.nombre || '', descripcion: r.data.descripcion || '' })).catch(e => console.error(e));
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      if (id) {
        await actualizarPuesto(id, form);
        alert('Puesto actualizado');
      } else {
        await crearPuesto(form);
        alert('Puesto creado');
      }
      navigate('/puestos');
    } catch (err) { console.error(err); alert('Error al guardar'); } finally { setLoading(false); }
  };

  return (
    <div className="form-card">
      <header className="form-card-header">
        <h3>{id ? 'Editar Puesto' : 'Nuevo Puesto'}</h3>
        <p className="muted">Define el nombre y la descripción del puesto.</p>
      </header>

      <form onSubmit={handleSubmit} className="form-grid" aria-label="Formulario de puesto">
        <div className="form-row full">
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" name="nombre" placeholder="Ej: Coordinador" value={form.nombre} onChange={handleChange} required />
        </div>

        <div className="form-row full">
          <label htmlFor="descripcion">Descripción</label>
          <textarea id="descripcion" name="descripcion" placeholder="Descripción breve" value={form.descripcion} onChange={handleChange} />
        </div>

        <div className="form-actions">
          <button className="btn primary" type="submit" disabled={loading}>{loading ? 'Guardando...' : (id ? 'Actualizar' : 'Crear')}</button>
          <button type="button" className="btn outline" onClick={() => navigate('/puestos')}>Cancelar</button>
        </div>
      </form>
    </div>
  );
};

export default PuestoComponent;
