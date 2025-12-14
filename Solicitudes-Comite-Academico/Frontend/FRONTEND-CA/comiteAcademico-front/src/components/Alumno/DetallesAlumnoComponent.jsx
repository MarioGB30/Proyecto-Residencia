import React, { useEffect, useState } from 'react';
import { obtenerAlumnoPorId } from '../../service/AlumnoService';
import { useParams, useNavigate } from 'react-router-dom';
import './DetallesAlumno.css';

const DetallesAlumnoComponent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [alumno, setAlumno] = useState(null);

  useEffect(() => {
    obtenerAlumnoPorId(id).then((res) => setAlumno(res.data));
  }, [id]);

  if (!alumno) return <p>Cargando detalles...</p>;

  return (
    <div className="detalles-container">
      <h2>Detalles del Alumno</h2>
      <p><strong>ID:</strong> {alumno.idAlumno}</p>
      <p><strong>Número de Control:</strong> {alumno.numeroControl}</p>
      <p><strong>Nombre:</strong> {alumno.nombreAlumno}</p>
      <p><strong>Semestre:</strong> {alumno.semestre}</p>
      <p><strong>Celular:</strong> {alumno.numeroCelular}</p>
      <p><strong>Teléfono Fijo:</strong> {alumno.telefonoFijo}</p>
      <p><strong>Correo:</strong> {alumno.correo}</p>
      <p><strong>Carrera:</strong> {alumno.carrera?.nombreCarrera}</p>

      <button className="btn btn-primary" onClick={() => navigate('/alumnos')}>
        Volver
      </button>
    </div>
  );
};

export default DetallesAlumnoComponent;
