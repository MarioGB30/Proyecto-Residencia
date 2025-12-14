import React, { useState, useEffect } from "react";
import {
  crearCarrera,
  actualizarCarrera,
  obtenerCarreraPorId,
} from "../../services/CarreraService";

import './CarreraComponent.css';

const CarreraComponent = ({ idCarrera, onClose, onSuccess }) => {
  const [nombre, setNombre] = useState("");

  useEffect(() => {
    if (idCarrera) {
      obtenerCarreraPorId(idCarrera)
        .then((response) => {
          setNombre(response.data.nombre);
        })
        .catch((error) => console.error("Error al cargar carrera:", error));
    }
  }, [idCarrera]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const carreraData = { nombre };

    try {
      if (idCarrera) {
        await actualizarCarrera(idCarrera, carreraData);
        alert("Carrera actualizada correctamente");
      } else {
        await crearCarrera(carreraData);
        alert("Carrera creada correctamente");
      }
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error al guardar carrera:", error);
      alert("Error al guardar carrera");
    }
  };

  return (
    <div className="carrera-form-wrapper" onClick={onClose}>
      <div className="carrera-form-container" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <div>
            <p className="eyebrow">{idCarrera ? "Edición" : "Nuevo"}</p>
            <h2>{idCarrera ? "Editar Carrera" : "Registrar Nueva Carrera"}</h2>
          </div>
          <button type="button" onClick={onClose} className="btn-close-modal">
            <i className='bx bx-x'></i>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre-carrera">Nombre de la carrera</label>
            <input
              id="nombre-carrera"
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Ingeniería en Sistemas"
              required
            />
          </div>

          <div className="button-container">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {idCarrera ? "Actualizar Carrera" : "Crear Carrera"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CarreraComponent;
