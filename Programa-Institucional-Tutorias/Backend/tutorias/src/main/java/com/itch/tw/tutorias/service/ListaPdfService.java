package com.itch.tw.tutorias.service;

public interface ListaPdfService {
	
	/**
     * Genera el PDF de una lista de asistencia y devuelve el contenido en bytes.
     * @param idLista id de la lista de asistencia
     * @return arreglo de bytes con el PDF
     */
    byte[] generarPdfListaAsistencia(Long idLista);

}
