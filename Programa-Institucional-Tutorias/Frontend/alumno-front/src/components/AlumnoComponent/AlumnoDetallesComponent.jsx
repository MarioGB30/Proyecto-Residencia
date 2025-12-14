import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Importa useNavigate
import { obtenerAlumnoPorId } from "../../services/AlumnoService";
import './AlumnoDetallesComponent.css'; // Importa los nuevos estilos

export const AlumnoDetallesComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // Hook para navegación
  const [alumno, setAlumno] = useState(null);
  const [loading, setLoading] = useState(true); // Estado de carga
  const [error, setError] = useState(null); // Estado de error

  useEffect(() => {
    setLoading(true); // Inicia carga
    setError(null); // Resetea error
    obtenerAlumnoPorId(id)
      .then((response) => {
        setAlumno(response.data);
        setLoading(false); // Finaliza carga
      })
      .catch((error) => {
        console.error("Error obteniendo los detalles del alumno:", error);
        setError("No se pudieron cargar los detalles del alumno.");
        setLoading(false); // Finaliza carga incluso si hay error
      });
  }, [id]);

  // --- Componente Auxiliar para Ítem de Detalle ---
  const DetailItem = ({ icon, label, value }) => (
    <div className="detail-item">
      <i className={`bx ${icon} detail-icon`}></i>
      <div className="detail-content">
        <span className="label">{label}</span>
        <span className="value">{value || '-'}</span> {/* Muestra '-' si el valor es nulo/vacío */}
      </div>
    </div>
  );

  // --- Renderizado Condicional ---
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-message">
           <i className='bx bx-loader-alt bx-spin'></i> {/* Icono de carga con animación */}
           Cargando detalles del alumno...
        </div>
      </div>
    );
  }

  if (error) {
     return (
      <div className="loading-container"> {/* Reutiliza el contenedor */}
        <div className="loading-message" style={{color: 'var(--red)'}}> {/* Mensaje de error */}
           <i className='bx bx-error-circle'></i>
           {error}
        </div>
      </div>
    );
  }

  if (!alumno) { // Si no hay alumno después de cargar y sin error (caso raro)
    return (
        <div className="loading-container">
             <div className="loading-message">No se encontró el alumno.</div>
        </div>
    );
  }

  // --- Renderizado Principal ---
  return (
    <div className="details-container">
      <div className="details-card">

        {/* Encabezado con Avatar e Info Principal */}
        <div className="details-header">
          <div className="details-avatar">
             {/* Puedes usar una imagen real si la tienes: <img src={alumno.fotoUrl || 'placeholder.png'} alt="Avatar"/> */}
             <i className='bx bxs-user'></i> {/* Icono placeholder */}
          </div>
          <div className="details-header-info">
            <h2>{`${alumno.nombreAlumno} ${alumno.apellidosAlumno}`}</h2>
            <p>{alumno.email}</p>
          </div>
        </div>

        {/* Cuerpo con Detalles Específicos */}
        <div className="details-body">
          <DetailItem icon="bxs-id-card" label="Número de Control" value={alumno.numeroControl} />
          <DetailItem icon="bxs-graduation" label="Semestre" value={alumno.semestre} />
          <DetailItem icon="bx-hash" label="ID Interno" value={alumno.id} />
          {/* Puedes añadir más detalles aquí si los tienes */}
          {/* Ejemplo: <DetailItem icon="bxs-calendar" label="Fecha de Registro" value={formatearFecha(alumno.fechaRegistro)} /> */}
        </div>

        {/* Acciones (Botón Volver) */}
        <div className="details-actions">
            <button className="btn-back" onClick={() => navigate(-1)}> {/* Navega a la página anterior */}
                 <i className='bx bx-arrow-back'></i> Volver a la lista
            </button>
        </div>

      </div>
    </div>
  );
};

export default AlumnoDetallesComponent;
