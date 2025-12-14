package com.itch.tw.tutorias.dto;

public interface ReporteAsistenciaDto {
	Long getId();
    Long getTotalActividades();
    Long getTotalAsistencias();
    Double getPromedioAsistencias();
    String getNombreAlumno();
    String getApellidosAlumno();
    String getNumeroControl();
    Long getIdCarrera();
    String getEstado(); // nuevo

}
