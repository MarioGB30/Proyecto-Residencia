// src/components/MaestroDetallesComponent.jsx <-- Verifica la ruta

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Importa useNavigate
import { obtenerMaestroPorId } from "../../services/MaestroService"; // Verifica la ruta del servicio
import './MaestroDetalles.css'; // <--- IMPORTANTE: Importa el CSS específico

export const MaestroDetallesComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // Hook para navegación
  const [maestro, setMaestro] = useState(null);
  const [loading, setLoading] = useState(true); // Estado de carga
  const [error, setError] = useState(null); // Estado de error

  useEffect(() => {
    setLoading(true);
    setError(null);
    obtenerMaestroPorId(id)
      .then((response) => {
        setMaestro(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error obteniendo los detalles del maestro:", error);
        setError("No se pudieron cargar los detalles del maestro.");
        setLoading(false);
      });
  }, [id]);

  // --- Componente Auxiliar para Ítem de Detalle ---
  // (Reutilizable, puedes moverlo a otro archivo si quieres)
  const DetailItem = ({ icon, label, value, children }) => (
    <div className="detail-item"> {/* Usa clase del CSS */}
      <i className={`bx ${icon} detail-icon`}></i> {/* Usa clase del CSS */}
      <div className="detail-content"> {/* Usa clase del CSS */}
        <span className="label">{label}</span> {/* Usa clase del CSS */}
        {children || <span className="value">{value || '-'}</span>} {/* Usa clase del CSS */}
      </div>
    </div>
  );

  // --- Renderizado Condicional (Carga/Error) ---
  if (loading) {
    return (
      // Clases definidas en el CSS para carga
      <div className="loading-container">
        <div className="loading-message">
           {/* Añade bx-spin para la animación definida en CSS */}
           <i className='bx bx-loader-alt bx-spin'></i>
           Cargando detalles del maestro...
        </div>
      </div>
    );
  }

  if (error) {
     return (
      // Clases definidas en el CSS para error
      <div className="loading-container">
        <div className="loading-message" style={{color: 'var(--red)'}}>
           <i className='bx bx-error-circle'></i>
           {error}
        </div>
      </div>
    );
  }

  if (!maestro) { // Si no hay datos después de cargar
    return (
        <div className="loading-container">
             <div className="loading-message">No se encontró información para este maestro.</div>
        </div>
    );
  }

  // --- Renderizado Principal ---
  // Construye el nombre completo asegurándote de manejar valores nulos/undefined
  const nombreCompleto = `${maestro.nombre || ''} ${maestro.apellidoPaterno || ''} ${maestro.apellidoMaterno || ''}`.trim();

  return (
    // Contenedor principal de la página de detalles
    <div className="details-container"> {/* Usa clase del CSS */}
      {/* Tarjeta donde se muestra la información */}
      <div className="details-card"> {/* Usa clase del CSS */}

        {/* Encabezado: Avatar + Nombre/Subtítulo */}
        <div className="details-header"> {/* Usa clase del CSS */}
          <div className="details-avatar"> {/* Usa clase del CSS */}
             <i className='bx bxs-user-rectangle'></i> {/* Icono representativo */}
          </div>
          <div className="details-header-info"> {/* Usa clase del CSS */}
            <h2>{nombreCompleto || 'Maestro sin nombre'}</h2>
            <p>{maestro.especialidad?.nombre || 'Sin especialidad asignada'}</p> {/* Acceso seguro */}
          </div>
        </div>

        {/* Cuerpo: Lista de detalles específicos */}
        <div className="details-body"> {/* Usa clase del CSS */}
          {/* Usamos el componente DetailItem para cada dato */}
          <DetailItem icon="bxs-key" label="Clave Maestro" value={maestro.claveMaestro} />
          <DetailItem icon="bxs-id-card" label="ID Interno" value={maestro.idMaestro} />
          <DetailItem icon="bxs-award" label="Especialidad (Nombre)" value={maestro.especialidad?.nombre} />

          {/* Caso especial para "Es Tutor" usando el badge como children */}
          <DetailItem icon="bxs-check-shield" label="¿Es Tutor?">
              <span className={`status-badge ${maestro.esTutor ? 'tutor-yes' : 'tutor-no'}`}> {/* Clases del CSS */}
                  {maestro.esTutor ? 'Sí' : 'No'}
              </span>
          </DetailItem>

          {/* Aquí puedes añadir más DetailItem si tienes más datos */}
          {/* <DetailItem icon="bxs-envelope" label="Correo" value={maestro.correo} /> */}
        </div>

        {/* Pie de la tarjeta: Botón de acción */}
        <div className="details-actions"> {/* Usa clase del CSS */}
            <button className="btn-back" onClick={() => navigate(-1)}> {/* Usa clase del CSS */}
                 <i className='bx bx-arrow-back'></i> Volver a la lista
            </button>
        </div>

      </div>
    </div>
  );
};

export default MaestroDetallesComponent;