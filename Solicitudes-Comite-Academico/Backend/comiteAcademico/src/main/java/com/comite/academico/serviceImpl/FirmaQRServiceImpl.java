package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.comite.academico.dto.FirmaQRDto;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.FirmaQR;
import com.comite.academico.mapper.FirmaQRMapper;
import com.comite.academico.repository.EmpleadoRepository;
import com.comite.academico.repository.FirmaQRRepository;
import com.comite.academico.service.FirmaQRService;

import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FirmaQRServiceImpl implements FirmaQRService {

    private final FirmaQRRepository firmaQRRepository;
    private final EmpleadoRepository empleadoRepository;

    @Override
    public FirmaQRDto crearFirma(FirmaQRDto dto) {
        if (dto.getEmpleado() == null || dto.getEmpleado().getIdEmpleado() == null) {
            throw new IllegalArgumentException("Se requiere un empleado válido");
        }
        
        Empleado empleado = empleadoRepository.findById(dto.getEmpleado().getIdEmpleado())
                .orElseThrow(() -> new EntityNotFoundException("Empleado no encontrado"));

        FirmaQR firmaQR = new FirmaQR();
        firmaQR.setRutaFirma(dto.getRutaFirma());
        firmaQR.setEmpleado(empleado);

        return FirmaQRMapper.toDto(firmaQRRepository.save(firmaQR));
    }
    /*
    @Override
    public FirmaQRDto crearFirma(FirmaQRDto dto) {
        Empleado empleado = empleadoRepository.findById(dto.getEmpleado().getIdEmpleado())
                .orElseThrow(() -> new EntityNotFoundException("Empleado no encontrado"));

        FirmaQR firmaQR = new FirmaQR();
        firmaQR.setRutaFirma(dto.getRutaFirma());
        firmaQR.setEmpleado(empleado); // asigna empleado existente

        return FirmaQRMapper.toDto(firmaQRRepository.save(firmaQR));
    }
     */
    @Override
    public FirmaQRDto actualizarFirma(Long idFirma, FirmaQRDto dto) {
        FirmaQR firmaExistente = firmaQRRepository.findById(idFirma)
                .orElseThrow(() -> new EntityNotFoundException("Firma no encontrada"));

        firmaExistente.setRutaFirma(dto.getRutaFirma());

        // si se quiere cambiar el empleado de la firma
        if (dto.getEmpleado() != null) {
            Empleado empleado = empleadoRepository.findById(dto.getEmpleado().getIdEmpleado())
                    .orElseThrow(() -> new EntityNotFoundException("Empleado no encontrado"));
            firmaExistente.setEmpleado(empleado);
        }

        return FirmaQRMapper.toDto(firmaQRRepository.save(firmaExistente));
    }

    @Transactional
    @Override
    public void eliminarFirma(Long idFirma) {
        FirmaQR firma = firmaQRRepository.findById(idFirma)
                .orElseThrow(() -> new EntityNotFoundException("Firma no encontrada"));
        
        // Romper relación bidireccional si es necesario
        if (firma.getEmpleado() != null && firma.getEmpleado().getFirmaQR() != null) {
            firma.getEmpleado().setFirmaQR(null);
        }
        
        firmaQRRepository.delete(firma);
    }
    /*
    @Transactional
    @Override
    public void eliminarFirma(Long idFirma) {
    	/*
        FirmaQR firma = firmaQRRepository.findById(idFirma)
                .orElseThrow(() -> new EntityNotFoundException("Firma no encontrada"));

        // ⚠️ Elimina solo la firma, NO el empleado
        //firma.setEmpleado(null);
        firmaQRRepository.delete(firma);
        //
    	if (!firmaQRRepository.existsById(idFirma)) {
            throw new EntityNotFoundException("Firma no encontrada");
        }
        firmaQRRepository.deleteById(idFirma);
    }
*/

    @Override
    public List<FirmaQRDto> obtenerTodasLasFirmas() {
        return firmaQRRepository.findAll()
                .stream()
                .map(FirmaQRMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public FirmaQRDto obtenerFirmaPorId(Long idFirma) {
        return firmaQRRepository.findById(idFirma)
                .map(FirmaQRMapper::toDto)
                .orElseThrow(() -> new EntityNotFoundException("Firma no encontrada"));
    }

    @Override
    public FirmaQRDto obtenerFirmaPorEmpleado(Long idEmpleado) {
        return firmaQRRepository.findByEmpleado_IdEmpleado(idEmpleado)
                .map(FirmaQRMapper::toDto)
                .orElseThrow(() -> new EntityNotFoundException("No se encontró firma para este empleado"));
    }
}
