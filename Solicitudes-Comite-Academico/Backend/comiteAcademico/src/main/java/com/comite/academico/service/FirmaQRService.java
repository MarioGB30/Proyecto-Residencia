package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.FirmaQRDto;

public interface FirmaQRService {
	
	FirmaQRDto crearFirma(FirmaQRDto dto);
    FirmaQRDto actualizarFirma(Long idFirma, FirmaQRDto dto);
    void eliminarFirma(Long idFirma);
    List<FirmaQRDto> obtenerTodasLasFirmas();
    FirmaQRDto obtenerFirmaPorId(Long idFirma);
    FirmaQRDto obtenerFirmaPorEmpleado(Long idEmpleado);

}
