package com.comite.academico.mapper;

import com.comite.academico.dto.EmpleadoSimpleDto;
import com.comite.academico.dto.FirmaQRDto;
import com.comite.academico.entity.FirmaQR;
public class FirmaQRMapper {

    public static FirmaQRDto toDto(FirmaQR firmaQR) {
        if (firmaQR == null) return null;

        EmpleadoSimpleDto empleadoDto = null;
        if (firmaQR.getEmpleado() != null) {
            empleadoDto = new EmpleadoSimpleDto(
                firmaQR.getEmpleado().getIdEmpleado(),
                firmaQR.getEmpleado().getClaveEmpleado(),
                firmaQR.getEmpleado().getNombreEmpleado(),
                firmaQR.getEmpleado().getNumeroCelular(),
                firmaQR.getEmpleado().getTelefonoFijo()
            );
        }

        return new FirmaQRDto(
            firmaQR.getIdFirma(),
            firmaQR.getRutaFirma(),
            empleadoDto
        );
    }

    public static FirmaQR toEntity(FirmaQRDto dto) {
        if (dto == null) return null;

        FirmaQR firmaQR = new FirmaQR();
        firmaQR.setIdFirma(dto.getIdFirma());
        firmaQR.setRutaFirma(dto.getRutaFirma());
        
        // Para convertir de vuelta, necesitarías cargar el empleado desde la base de datos
        // Esto se manejará en el servicio
        
        return firmaQR;
    }
}

/*
public class FirmaQRMapper {

    public static FirmaQRDto toDto(FirmaQR firmaQR) {
        if (firmaQR == null) return null;

        return new FirmaQRDto(
                firmaQR.getIdFirma(),
                firmaQR.getRutaFirma(),
                firmaQR.getEmpleado() // Devuelve el objeto completo
        );
    }

    public static FirmaQR toEntity(FirmaQRDto dto) {
        if (dto == null) return null;

        FirmaQR firmaQR = new FirmaQR();
        firmaQR.setIdFirma(dto.getIdFirma());
        firmaQR.setRutaFirma(dto.getRutaFirma());
        firmaQR.setEmpleado(dto.getEmpleado()); // Se pasa el empleado completo

        return firmaQR;
    }
}*/