package com.itch.tw.tutorias.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.dto.ReporteAsistenciaDto;
import com.itch.tw.tutorias.entity.DetalleAsistencia;

import feign.Param;

@Repository
public interface DetalleAsistenciaRepository extends JpaRepository<DetalleAsistencia, Long> {

	List<DetalleAsistencia> findByListaAsistencia_IdListaAsistencia(Long idListaAsistencia);

	List<DetalleAsistencia> findByTutorado_Id(Long idTutorado);

	@Modifying
	@Query("DELETE FROM DetalleAsistencia da WHERE da.listaAsistencia.id = :idListaAsistencia")
	void deleteByIdListaAsistencia(@Param("idListaAsistencia") Long idListaAsistencia);

	@Query(value = """
	        SELECT
	            a.id AS id,
	            COUNT(da.asistencia) AS totalActividades,
	            SUM(da.asistencia) AS totalAsistencias,
	            CASE
	                WHEN COUNT(da.asistencia) = 0 THEN 0
	                ELSE (SUM(da.asistencia) / COUNT(da.asistencia)) * 100
	            END AS promedioAsistencias,
	            a.nombre_alumno AS nombreAlumno,
	            a.apellido_alumno AS apellidosAlumno,
	            a.numero_control AS numeroControl,
	            a.id_carrera AS idCarrera,
	            MAX(tt.estado) AS estado
	        FROM detalle_asistencia da
	        JOIN alumno a ON da.id_tutorado = a.id
	        LEFT JOIN tutor_tutorado tt ON a.id = tt.alumno_id
	        GROUP BY a.id, a.nombre_alumno, a.apellido_alumno, a.numero_control, a.id_carrera
	        ORDER BY a.id
	        """, nativeQuery = true)
	List<ReporteAsistenciaDto> obtenerReporteAsistencias();


	/*
	@Query(value = """
			SELECT
			    a.id AS id,
			    COUNT(da.asistencia) AS totalActividades,
			    SUM(da.asistencia) AS totalAsistencias,
			    CASE
			      WHEN COUNT(da.asistencia) = 0 THEN 0
			      ELSE (SUM(da.asistencia)/COUNT(da.asistencia))*100
			    END AS promedioAsistencias,
			    a.nombre_alumno AS nombreAlumno,
			    a.apellido_alumno AS apellidosAlumno,
			    a.numero_control AS numeroControl,
			    a.id_carrera AS idCarrera,
			    MAX(tt.estado) AS estado
			FROM detalle_asistencia da
			JOIN alumno a ON da.id_tutorado = a.id
			LEFT JOIN tutor_tutorado tt ON a.id = tt.alumno_id
			GROUP BY a.id, a.nombre_alumno, a.apellido_alumno, a.numero_control, a.id_carrera
			ORDER BY a.id
			""", nativeQuery = true)
	List<ReporteAsistenciaDto> obtenerReporteAsistencias();
*/
	
	@Query(value = """
	        SELECT
	            a.id AS id,
	            COALESCE(COUNT(da.asistencia), 0) AS totalActividades,
	            COALESCE(SUM(da.asistencia), 0) AS totalAsistencias,
	            CASE WHEN COUNT(da.asistencia) = 0 THEN 0
	                 ELSE (SUM(da.asistencia) / COUNT(da.asistencia)) * 100
	            END AS promedioAsistencias,
	            a.nombre_alumno AS nombreAlumno,
	            a.apellido_alumno AS apellidosAlumno,
	            a.numero_control AS numeroControl,
	            a.id_carrera AS idCarrera,
	            tt.estado AS estado
	        FROM alumno a
	        JOIN tutor_tutorado tt
	              ON a.id = tt.alumno_id
	             AND tt.maestro_id = :idTutor
	        LEFT JOIN detalle_asistencia da
	              ON da.id_tutorado = a.id
	        GROUP BY a.id, a.nombre_alumno, a.apellido_alumno, a.numero_control, a.id_carrera, tt.estado
	        ORDER BY a.id
	        """, nativeQuery = true)
	List<ReporteAsistenciaDto> obtenerReporteAsistenciasPorTutor(@Param("idTutor") Long idTutor);



	/*
	@Query(value = """
							SELECT
			    a.id AS id,
			    COALESCE(COUNT(da.asistencia), 0) AS totalActividades,
			    COALESCE(SUM(da.asistencia), 0) AS totalAsistencias,
			    CASE WHEN COUNT(da.asistencia) = 0 THEN 0
			         ELSE (SUM(da.asistencia) / COUNT(da.asistencia)) * 100
			    END AS promedioAsistencias,
			    a.nombre_alumno AS nombreAlumno,
			    a.apellido_alumno AS apellidosAlumno,
			    a.numero_control AS numeroControl,
			    a.id_carrera AS idCarrera,
			    tt.estado AS estado
			FROM alumno a
			JOIN tutor_tutorado tt
			      ON a.id = tt.alumno_id
			     AND tt.maestro_id = :idTutor
			LEFT JOIN detalle_asistencia da
			      ON da.id_tutorado = a.id
			GROUP BY a.id, a.nombre_alumno, a.apellido_alumno, a.numero_control, a.id_carrera, tt.estado
			ORDER BY a.id
							""", nativeQuery = true)
	List<ReporteAsistenciaDto> obtenerReporteAsistenciasPorTutor(@Param("idTutor") Long idTutor);
	*/

}